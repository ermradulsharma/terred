'use client';
import React, { useState, useEffect, useLayoutEffect } from 'react';
import { Formik, FormikErrors, Form } from 'formik';

import { RxCross2 } from 'react-icons/rx';
import Image from 'next/image';
import axios from 'axios';
import { IoMdArrowRoundBack } from 'react-icons/io';
import Imageupload from '@components/ImageUpload/Imageupload';
import VideoUpload from '@components/ViderUploader/index';

import { Checkbox } from 'antd';
import { ADDPRODUCTFORMPROPS } from '../../../types/interfaces';
import showToast from '@components/Toaster/toast';
import { useQuery } from '@tanstack/react-query';
import {
  AddproductsinitialValues,
  AddProductvalidationSchema,
} from '@data/data';
import { ICategory } from '../../../types/types';
import { fetchCategories, fetchSubCategories } from '@config/fetch';
import Loader from '@components/Loader/Loader';
import { ImageRemoveHandler } from '@utils/helperFunctions';
import Cookies from 'js-cookie';

const FormElements: React.FC<ADDPRODUCTFORMPROPS> = ({
  EditInitialValues,
  EditProductValue,
  setselecteMenu,
  setEditProduct,
}) => {
  const [imagesUrl, setImagesUrl] = useState<any[]>([]);
  const [posterimageUrl, setposterimageUrl] = useState<any[] | null>(
    EditInitialValues ? [EditInitialValues.posterImageUrl] : [],
  );
  const [videoUrl, setVideoUrl] = useState<any | null>(null);
  const [loading, setloading] = useState<boolean>(false);
  const [productInitialValue, setProductInitialValue] = useState<
    any | null | undefined
  >(EditProductValue);
  const [imgError, setError] = useState<string | null | undefined>();
  const [Categories, setCategories] = useState<any[]>();
  const [VariationOption, setVariationOption] =
    useState<string>('withoutVariation');
  const [productUpdateFlat, setProductUpdateFlat] = useState(false);
  // const [selectedCategories, setSelectedCategories] = useState<number>(null);
  // const [selectedSubcategories, setSelectedSubcategories] = useState<number[]>(
  //   [],
  // );

  const admin_token = Cookies.get('2guysAdminToken');
  const super_admin_token = Cookies.get('superAdminToken');

  const token = admin_token ? admin_token : super_admin_token;
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>([]);

  useLayoutEffect(() => {
    const CategoryHandler = async () => {
      try {
        if (!EditInitialValues) return;

        setProductUpdateFlat(true);
        const {
          posterImageUrl,
          productImages,
          posterImagePublicId,
          _id,
          createdAt,
          updatedAt,
          categories,
          SubCategoryId,
          __v,
          ...EditInitialProductValues
        } = EditInitialValues as any;

        console.log('Hello from form elememts before');
        console.log([categories[0].id]);
        console.log(selectedCategoryIds);
        setSelectedCategoryIds([categories[0].id]);
        console.log('Hello from form elememts after');
        console.log(selectedCategoryIds);
        productImages ? setImagesUrl(productImages) : null;
        posterImageUrl
          ? setposterimageUrl([
              { imageUrl: posterImageUrl, publicId: posterImagePublicId },
            ])
          : null;

        if (SubCategoryId) {
          const subcatArr = [];
          subcatArr.push(SubCategoryId);
          setSelectedSubcategoryIds(subcatArr);
        }

        setProductInitialValue({
          ...EditInitialProductValues,
          name: EditInitialProductValues.title,
        });
      } catch (err) {
        console.log(err, 'err');
      }
    };

    CategoryHandler();
  }, []);
  const onSubmit = async (values: any, { resetForm }: any) => {
    console.log('+++++++++++++++++++++++++++++++');
    console.log(values);
    try {
      setError(null);
      const posterImageUrl = posterimageUrl && posterimageUrl[0];

      if (!posterImageUrl || !(imagesUrl.length > 0)) {
        return showToast('warn', 'Please select relevant Images');
      }
      if (!values.name || !values.description || !values.price) {
        return showToast('warn', 'Please fill all the fields');
      }
      // if (!videoUrl) {
      //   return showToast('warn', 'Please select a relevant video');
      // }

      const newValues = {
        ...values,
        posterImageUrl: posterImageUrl.imageUrl,
        posterImagePublicId: posterImageUrl.publicId,
        videoUrl: videoUrl && videoUrl.videoUrl,
        videoPublicId: videoUrl && videoUrl.publicId,
        productImages: imagesUrl,
        categories: [selectedCategoryIds[0]],
      };

      console.log(newValues);

      setloading(true);
      console.log(EditInitialValues);
      const updateFlag = productUpdateFlat;

      const url = updateFlag
        ? `/api/product/update-product`
        : '/api/product/add-product';

      const finalValues = updateFlag
        ? { ...newValues, id: EditInitialValues.id }
        : newValues;
      await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}${url}`,
        finalValues,
      );

      showToast(
        'success',
        `Product has been successfully ${updateFlag ? 'updated!' : 'Addded'}`,
      );
      setProductInitialValue(AddproductsinitialValues);
      resetForm();
      setloading(false);
      setposterimageUrl(null);
      setImagesUrl([]);
      setSelectedCategoryIds([]);
      setSelectedSubcategoryIds([]);

      updateFlag ? setEditProduct && setEditProduct(undefined) : null;
    } catch (err: any) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
        console.log(err.response.data.message, 'err.response.data.message');
      } else {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('An unexpected error occurred');
        }
      }
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    const CategoryHandler = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/categories/getAllCategories`,
        );
        const allCategories = await response.json();
        setCategories(allCategories);
      } catch (err) {
        console.log(err, 'err');
      }
    };

    CategoryHandler();
  }, []);

  const {
    data: categoriesList = [],
    error,
    isLoading,
  } = useQuery<ICategory[], Error>({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  });
  const {
    data: subCategoriesList = [],
    error: subError,
    isLoading: subLoading,
  } = useQuery<ICategory[], Error>({
    queryKey: ['subcategories'],
    queryFn: fetchSubCategories,
  });

  const [selectedSubcategoryIds, setSelectedSubcategoryIds] = useState<
    number[]
  >([]);
  const [filteredSubcategories, setFilteredSubcategories] = useState<
    ICategory[]
  >([]);

  // useEffect(() => {
  //   setSelectedSubcategoryIds([]);

  //   const filteredSubcategories = subCategoriesList.filter((subcategory) =>
  //     selectedCategoryIds.includes(subcategory.CategoryId),
  //   );

  //   setFilteredSubcategories(filteredSubcategories);
  // }, [selectedCategoryIds, categoriesList]);

  return (
    <>
      <p
        className="text-lg font-black mb-4 flex items-center justify-center gap-2 hover:bg-gray-200 w-fit p-2 cursor-pointer text-black dark:bg-black dark:text-white"
        onClick={() => {
          setselecteMenu('Add All Products');
        }}
      >
        <IoMdArrowRoundBack /> Back
      </p>

      <Formik
        enableReinitialize
        initialValues={
          productInitialValue ? productInitialValue : AddproductsinitialValues
        }
        validationSchema={AddProductvalidationSchema}
        onSubmit={onSubmit}
      >
        {(formik) => {
          return (
            <Form onSubmit={formik.handleSubmit}>
              <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">
                <div className="flex flex-col gap-9 ">
                  <div className="rounded-sm border border-stroke bg-white dark:bg-black py-4 px-6">
                    <div className="rounded-sm border border-stroke bg-white dark:bg-black">
                      <div className="border-b border-stroke py-4 px-4 ">
                        <h3 className="font-medium text-black dark:text-white">
                          Add Product Thumnail
                        </h3>
                      </div>

                      {posterimageUrl && posterimageUrl?.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
                          {posterimageUrl.map((item: any, index) => {
                            return (
                              <div
                                className="relative group rounded-lg overflow-hidden shadow-md bg-white dark:bg-black transform transition-transform duration-300 hover:scale-105"
                                key={index}
                              >
                                <div className="absolute top-1 right-1 invisible group-hover:visible text-red-600 bg-white dark:bg-black rounded-full">
                                  <RxCross2
                                    className="cursor-pointer text-red-600-500 hover:text-red-600-700"
                                    size={17}
                                    onClick={() => {
                                      ImageRemoveHandler(
                                        item.public_id,
                                        setposterimageUrl,
                                      );
                                    }}
                                  />
                                </div>
                                <Image
                                  key={index}
                                  className="object-cover w-full h-full"
                                  width={300}
                                  height={400}
                                  src={item?.imageUrl}
                                  alt={`productImage-${index}`}
                                />
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <>
                          <Imageupload setposterimageUrl={setposterimageUrl} />
                        </>
                      )}
                    </div>

                    <div className="flex flex-col ">
                      <div>
                        <label className="mb-3 block text-sm font-medium text-black dark:text-white ">
                          Product Title
                        </label>
                        <input
                          type="text"
                          name="name"
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          value={formik.values.name}
                          placeholder="Title"
                          className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                            formik.touched.name && formik.errors.name
                              ? 'border-red-500'
                              : ''
                          }`}
                        />
                        {formik.touched.name && formik.errors.name ? (
                          <div className="text-red-600-600 text-sm">
                            {formik.errors.name as String}
                          </div>
                        ) : null}
                      </div>

                      <div>
                        <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                          description{' '}
                        </label>
                        <textarea
                          name="description"
                          onChange={formik.handleChange}
                          value={formik.values.description}
                          placeholder="description"
                          className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                            formik.touched.description &&
                            formik.errors.description
                              ? 'border-red-500'
                              : ''
                          }`}
                        />
                        {formik.touched.description &&
                        formik.errors.description ? (
                          <div className="text-red-600 text-sm">
                            {
                              formik.errors.description as FormikErrors<
                                //@ts-expect-error
                                FormValues['description']
                              >
                            }
                          </div>
                        ) : null}
                      </div>

                      <div className="flex full gap-4">
                        <div className="w-[33%]">
                          <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                            Price
                          </label>

                          <input
                            type="number"
                            name="price"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.price}
                            placeholder="Product Price"
                            className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                              formik.touched.price && formik.errors.price
                                ? 'border-red-500'
                                : ''
                            }`}
                          />
                          {formik.touched.price && formik.errors.price ? (
                            <div className="text-red-600 text-sm">
                              {' '}
                              {formik.errors.price as FormikErrors<string>}
                            </div>
                          ) : null}
                        </div>
                      </div>

                      <div className="flex gap-4 flex-col">
                        <div className="w-full">
                          <label className="mb-3 block py-4 px-2 text-sm font-bold text-black dark:text-white">
                            Select Category
                          </label>
                          {isLoading ? (
                            <div>
                              <Loader />
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {categoriesList.map((category) => (
                                <div
                                  key={category.id}
                                  className="flex items-center space-x-2"
                                >
                                  <Checkbox
                                    checked={selectedCategoryIds.includes(
                                      category.id,
                                    )}
                                    onChange={(e) => {
                                      const checked = e.target.checked;
                                      setSelectedCategoryIds((prev) => {
                                        if (checked) {
                                          return [category.id];
                                        } else {
                                          setSelectedSubcategoryIds([]);
                                          return [];
                                        }
                                      });
                                    }}
                                    id={`category-${category.id}`}
                                  />
                                  <label
                                    htmlFor={`category-${category.id}`}
                                    className="ml-2 text-black dark:text-white"
                                  >
                                    {category.name}
                                  </label>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-5">
                  <div className="rounded-sm border border-stroke bg-white  dark:bg-black ">
                    <div className="rounded-sm border border-stroke bg-white dark:bg-black">
                      <div className="border-b border-stroke py-4 px-4 ">
                        <h3 className="font-medium text-black dark:text-white">
                          Add Product Video
                        </h3>
                      </div>

                      {videoUrl ? (
                        <div className="p-4">
                          <div className="relative group rounded-lg overflow-hidden shadow-md bg-white dark:bg-black transform transition-transform duration-300 hover:scale-105">
                            <div className="absolute top-1 right-1 invisible group-hover:visible text-red-600 bg-white dark:bg-black rounded-full">
                              <RxCross2
                                className="cursor-pointer text-red-600-500 hover:text-red-600-700"
                                size={17}
                                onClick={() => {
                                  setVideoUrl(null); // Remove the uploaded video
                                }}
                              />
                            </div>
                            <video
                              key="productVideo"
                              className="object-cover w-full h-full"
                              width={300}
                              height={400}
                              controls
                            >
                              <source src={videoUrl} type="video/mp4" />
                              Your browser does not support the video tag.
                            </video>
                          </div>
                        </div>
                      ) : (
                        <VideoUpload setVideoUrl={setVideoUrl} />
                      )}
                    </div>
                    <div className="rounded-sm border border-stroke bg-white  dark:bg-black">
                      <div className="border-b border-stroke py-4 px-4 dark:border-strokedark">
                        <h3 className="font-medium text-black dark:text-white">
                          Add Product Images
                        </h3>
                      </div>

                      <Imageupload setImagesUrl={setImagesUrl} />

                      {imagesUrl && imagesUrl.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
                          {imagesUrl.map((item: any, index) => {
                            return (
                              <div
                                className="relative group rounded-lg overflow-hidden shadow-md bg-white transform transition-transform duration-300 hover:scale-105"
                                key={index}
                              >
                                <div className="absolute top-1 right-1 invisible group-hover:visible text-red-600 bg-white rounded-full">
                                  <RxCross2
                                    className="cursor-pointer text-red-600-500 hover:text-red-600-700"
                                    size={17}
                                    onClick={() => {
                                      console.log('funciton called');
                                      ImageRemoveHandler(
                                        item.public_id,
                                        setImagesUrl,
                                      );
                                    }}
                                  />
                                </div>
                                <Image
                                  key={index}
                                  className="object-cover w-full h-full"
                                  width={300}
                                  height={200}
                                  src={item.imageUrl}
                                  alt={`productImage-${index}`}
                                />
                              </div>
                            );
                          })}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
              {imgError ? (
                <div className="flex justify-center">
                  <div className="text-red-600 pt-2 pb-2 text-red-600-500">
                    {imgError}
                  </div>
                </div>
              ) : null}

              <button
                type="submit"
                className="px-10 py-2 bg-[#cdb7aa] text-white rounded-md shadow-md hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#cdb7aa]"
              >
                {loading ? <Loader /> : 'Submit'}
              </button>
            </Form>
          );
        }}
      </Formik>
    </>
  );
};

export default FormElements;
