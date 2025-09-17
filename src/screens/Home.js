import { StyleSheet, Text, View } from 'react-native'
import { useSelector } from 'react-redux';



const Home = () => {
    const likes=useSelector(state=>state.Likereducer.likes)
    
    return (
        <View>
            <Text>Home</Text>
            <Text>Likes:{likes}</Text>
            <Text>Role:</Text>
            {/* <Button title='+' onPress={() => dispatch(inclikes())} />
            <Button title='-' onPress={() => dispatch(declikes())} />
            <Button title='++' onPress={() => dispatch(inc_by_amount(20))} /> */}
        </View>
    )
}

export default Home;

const styles = StyleSheet.create({

})
