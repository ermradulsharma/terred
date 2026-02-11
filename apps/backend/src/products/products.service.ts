import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { customHttpException } from '../utils/helper';
import { AddProductDto, UpdateProductDto } from './dto/product.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async getProducts() {
    try {
      // Log the result of findMany to the console (optional)
      const products = await this.prisma.products.findMany({
        include: {
          categories: true, // Include categories related to each product
        },
      });

      console.log(products);
      return products;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.NOT_FOUND);
    }
  }

  async addProduct(productData: AddProductDto) {
    console.log('Add product triggered');
    console.log(productData);
    try {
      const existingProduct = await this.prisma.products.findFirst({
        where: { name: productData.name },
      });
      if (existingProduct) {
        return {
          message: 'Product with this name already exists!',
          status: HttpStatus.FORBIDDEN,
        };
      }

      await this.prisma.products.create({
        data: {
          ...productData,
          productImages: productData.productImages ?? [],
          categories: {
            connect: productData.categories.map((id) => ({ id })),
          },
        },
      });
      return {
        message: 'Product created successfully 🎉',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }
  async updateProduct(productData: UpdateProductDto) {
    console.log('Update product triggered');
    console.log(productData);
    try {
      const existingProduct = await this.prisma.products.findFirst({
        where: { id: productData.id },
      });
      if (!existingProduct) {
        return {
          message: 'Product not found☹',
          status: HttpStatus.FORBIDDEN,
        };
      }

      await this.prisma.products.update({
        where: { id: productData.id },
        data: {
          name: productData.name ?? existingProduct.name,
          price: productData.price ?? existingProduct.price,
          description: productData.description ?? existingProduct.description,
          posterImageUrl:
            productData.posterImageUrl ?? existingProduct.posterImageUrl,
          posterImagePublicId:
            productData.posterImagePublicId ??
            existingProduct.posterImagePublicId,
          videoUrl: productData.videoUrl ?? existingProduct.videoUrl,
          videoPublicId:
            productData.videoPublicId ?? existingProduct.videoPublicId,

          productImages:
            productData.productImages ?? existingProduct.productImages ?? [],

          categories: {
            set: productData.categories?.map((id) => ({ id })) ?? [],
          },
        },
      });
      return {
        message: 'Product updated successfully 🎉',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  async removeProduct(id: number) {
    try {
      const productExist = await this.prisma.products.findUnique({
        where: { id },
      });

      if (!productExist) {
        return {
          message: 'Product does not exist ☹',
          status: HttpStatus.NOT_FOUND,
        };
      }

      await this.prisma.products.delete({
        where: { id },
      });

      return {
        message: 'Product removed successfully 😊',
        status: HttpStatus.OK,
      };
    } catch (error) {
      console.error('Error removing product:', error);
      customHttpException(error.message, 'BAD_REQUEST');
    }
  }
}
