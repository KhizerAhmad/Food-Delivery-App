import { FlatList, Text, View } from 'react-native'
import Button from '../components/Button'
import CartListItem from '../components/CartListItem'
import { useCart } from '@/providers/CartProvider'

const Cart = () => {
  const { items, total } = useCart()
  return (
    <View style={{ padding: 15 }}>
      <FlatList data={items} renderItem={({ item }) => <CartListItem cartItem={item} />} contentContainerStyle={{ gap: 10 }} />
      {items.length > 0 ? (
        <View >
          <Text style={{marginTop:20,fontSize:20,fontWeight:"500"}}>Total: ${total}</Text>
          <Button text="Checkout" />
        </View>
      ) : (
        <Text style={{fontSize:25,fontWeight:"500"}}>Cart is Empty</Text>
      )}
    </View>
  )
}

export default Cart
