import { useMutation } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../providers/AuthProvider';
import { Order } from '../../types';


//Supabase is being used as the backend and db
export const useInsertOrder = () => {
  const { session } = useAuth();

  return useMutation<Order, Error, number>({
    async mutationFn(total: number) {
      if (!session) {
        throw new Error('You must be signed in to place an order');
      }

      const { data, error } = await supabase
        .from('orders')
        .insert({ user_id: session.user.id, total })
        .select()
        .single();

      if (error) {
        throw new Error(error.message);
      }
      return data as Order;
    },
  });
};
