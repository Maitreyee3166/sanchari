export interface Category {
  _id: string;
  name: string;
  description: string;
  image: {
    url: string;
  };
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryState {
  isLoading: boolean;
  isError: string | null;
  categoryDialog: boolean;
  adminCategories: Category[];
  page: number;
  limit: number;
}

export interface CategoryContextType {
  categoryState: CategoryState;
  handleOpenCategoryDialog: () => void;
  handleCloseCategoryDialog: () => void;
  handleOpenCategoryPrevPage: () => void;
  handleOpenCategoryNextPage: () => void;
  handleOpenCategoryLimitChange: (limit: number) => void;
  fetchAdminCategory: ({page, limit}: {page: number, limit: number})=>Promise<any>
}
