import { useEffect, useState } from "react";
import { api, errorMessage } from "../lib/api";

export interface Blog {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  authorId: number;
  author: {
    name: string | null;
  };
}

function useApi<T>(url: string) {
  const [state, setState] = useState<{
    url?: string;
    data?: T;
    error?: string;
  }>({});

  useEffect(() => {
    let ignore = false;
    api.get<T>(url).then(
      (response) => !ignore && setState({ url, data: response.data }),
      (error) => !ignore && setState({ url, error: errorMessage(error) })
    );
    return () => {
      ignore = true;
    };
  }, [url]);

  const loading = state.url !== url;
  return {
    loading,
    data: loading ? undefined : state.data,
    error: loading ? undefined : state.error,
  };
}

export const useBlog = (id: string) => {
  const { loading, data, error } = useApi<{ blog: Blog }>(`/blog/${id}`);
  return { loading, blog: data?.blog, error };
};

export const useBlogs = (page: number) => {
  const { loading, data, error } = useApi<{
    blogs: Blog[];
    totalPages: number;
  }>(`/blog/bulk?page=${page}`);
  return {
    loading,
    blogs: data?.blogs ?? [],
    totalPages: data?.totalPages ?? 0,
    error,
  };
};
