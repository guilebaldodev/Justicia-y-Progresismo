"use client";

import { createContext, useContext, useState } from "react";
import Image from "next/image";
import { categories } from "./content";
import s from "./propuestas.module.css";

const CategoryContext = createContext(null);

export function CategorySelection({ children }) {
  const [category, setCategory] = useState("Todos");
  return <CategoryContext.Provider value={{ category, setCategory }}>{children}</CategoryContext.Provider>;
}

export function useServiceCategory() {
  const context = useContext(CategoryContext);
  if (!context) throw new Error("CategorySelection requerido");
  return context;
}

export function QuickCategories() {
  const { setCategory } = useServiceCategory();
  return <>
    <div className={s.modernCategoryList}>
      {categories.map(item => <a href="#areas" onClick={() => setCategory(item.name)} key={item.name}><Image src={item.icon} alt="" width={29} height={29}/><div><strong>{item.label}</strong><span>{item.description}</span></div><span aria-hidden="true">→</span></a>)}
    </div>
    <a className={s.textLink} href="#areas" onClick={() => setCategory("Todos")}>Ver todos los servicios <span aria-hidden="true">→</span></a>
  </>;
}
