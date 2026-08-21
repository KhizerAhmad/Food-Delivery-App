import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { Product } from '../../types';

export const useProductList = () => {
  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      const { data, error } = await supabase.from('products').select('*');
      if (error) {
        throw new Error(error.message);
      }
      return data;
    },
  });
};

export const useFetchProductID = (id:number) => {
  return useQuery<Product>({
    queryKey: ['products',id],
    queryFn: async () => {
      const { data, error } = await supabase.from('products').select('*').eq("id",id).single();
      if (error) {
        throw new Error(error.message);
      }
      return data;
    }
  });
};

export const useCreateProduct=()=>{
  const queryClient=useQueryClient();
  return useMutation({
    async mutationFn (data:any) {
      const {data:newProduct,error}=await supabase.from("products").insert({
        name:data.name,
        img:data.img,
        price:data.price
      }).single()
      if(error){
        throw new Error(error.message)
      }
      return newProduct;
    },
    async onSuccess(){
      await queryClient.invalidateQueries({ queryKey: ['products'] });
    }
  })
}

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    async mutationFn(data: { id: number; name: string; price: number; image: string }) {
      const { data: updatedProduct, error } = await supabase
        .from('products')
        .update({
          name: data.name,
          price: data.price,
          img: data.image,
        })
        .eq('id', data.id)
        .select()
        .single();
      if (error) {
        throw new Error(error.message);
      }
      return updatedProduct;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['products', variables.id] });
    },
  });
}

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    async mutationFn(id: number) {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
      if (error) {
        throw new Error(error.message);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
};