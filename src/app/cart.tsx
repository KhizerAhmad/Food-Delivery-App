import { Alert, FlatList, Text, View } from 'react-native'
import Button from '../components/Button'
import CartListItem from '../components/CartListItem'
import { useCart } from '@/providers/CartProvider'
import { useInsertOrder } from '@/api/orders'

const Cart = () => {
  const { items, total, clearCart } = useCart()
  const { mutate: insertOrder, isPending } = useInsertOrder()

  const placeOrder = () => {
    insertOrder(total, {
      onSuccess: (order) => {
        clearCart()
        Alert.alert('Order placed', `Your order #${order.id} has been placed successfully.`)
      },
      onError: (error) => {
        Alert.alert('Could not place order', error.message)
      },
    })
  }

  return (
    <View style={{ padding: 15 }}>
      <FlatList data={items} renderItem={({ item }) => <CartListItem cartItem={item} />} contentContainerStyle={{ gap: 10 }} />
      {items.length > 0 ? (
        <View >
          <Text style={{marginTop:20,fontSize:20,fontWeight:"500"}}>Total: ${total}</Text>
          <Button
            text={isPending ? "Placing order..." : "Checkout"}
            onPress={placeOrder}
            disabled={isPending}
          />
        </View>
      ) : (
        <Text style={{fontSize:25,fontWeight:"500"}}>Cart is Empty</Text>
      )}
    </View>
  )
}

export default Cart
