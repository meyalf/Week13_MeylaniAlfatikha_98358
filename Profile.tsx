import { Text, View } from "react-native";

interface iProfile {
    nama: string;
    umur: number;
}

const Profile = ({ nama, umur }: iProfile) => {
    return (
        <View>
            <Text>Halo nama ku, {nama}!</Text>
            <Text>Umur ku, {umur} tahun</Text>
        </View>
    );
};

export default Profile;