import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { BorrowStatus, Role } from '../generated/prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    if (book.totalCopies <= 0) {
      throw new BadRequestException('No copies available');
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      },
      include: {
        book: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        book: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async updateStatus(
    requestId: number,
    status: BorrowStatus,
    librarianRole: Role,
  ) {
    if (librarianRole !== Role.LIBRARIAN) {
      throw new ForbiddenException('Only librarians can update requests');
    }

    const request = await this.prisma.borrowRequest.findUnique({
      where: { id: requestId },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    const isReturning =
      status === BorrowStatus.RETURNED &&
      request.status !== BorrowStatus.RETURNED;

    const returnDate = isReturning ? new Date() : request.returnDate;

    const fineAmount =
      isReturning && returnDate
        ? calculateFine(request.dueDate, returnDate, 1000)
        : request.fineAmount;

    return this.prisma.borrowRequest.update({
      where: { id: requestId },
      data: {
        status,
        ...(isReturning && {
          returnDate,
          fineAmount,
        }),
      },
      include: {
        book: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }
}