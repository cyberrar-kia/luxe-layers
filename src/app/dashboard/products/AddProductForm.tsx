"use client";

import { addProductAction } from "../actions";
import { ProductForm } from "./ProductForm";

export function AddProductForm() {
  return <ProductForm action={addProductAction} submitLabel="Add product" />;
}
