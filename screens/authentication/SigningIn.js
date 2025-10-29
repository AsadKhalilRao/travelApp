import React,{useState} from 'react';
import { Text, View } from 'react-native';
import { COLORS, SIZES, TEXT } from '../../constants/theme';
import styles from './SignIn.style';
import { Formik } from 'formik';
// importing everything
import * as Yup from "yup"
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { TextInput } from 'react-native';
// Creating validation schema using yup(package for form validation) 
const validationSchema =Yup.object().shape({
    // Variables
    // Our password has to be a string and minimum of 8 characters
    // If characters are not 8 then we need to pass message to the user
    // password must be 8 characters
    password:Yup.string().min(8,"Password must be 8 characters").required("Required"),
    // Our email needs to be a string
    //Entered email must be of format
    //Email needs to be required 
    email:Yup.string().email("Provide a valid email").required("Required")
})
const SigningIn = () => {
// Creating state variable for when we are submitting 
// our data to the backend, we need to show indicator
//showing process is underway
const [loader,setLoader]=useState(false)
// When we sign in we get the response
const [responseData,setResponseData]=useState(null)
// We use obsecureText,setobsecureText to show and hide password
const [obsecureText,setobsecureText]=useState(false)

return(<View style={styles.container}>
    {/* Since we are going to have form , we are using Formik */}
    <Formik
    // To validate our form before we submit we need validationSchema
    validationSchema={validationSchema}   
    // initialValues come from top
    initialValues={{email:"",password:""}}
    // If everthing is valid on submit then we login
    onSubmit={(value)=>{}}
    
    >
    {/* Inside {} we of () we put methods  */}
    {/* handleChange , the change we are going to have 
    in our Text input  */}
    {/* errors , if there are any errors we need to show them , 
    right underneath our input fileds */}
    {}
        {({ handleChange,touched,handleSubmit,values,errors,isValid,setFieldTouched})=>{
           return( 
           <View>
             <View style={styles.wrapper}>
                <Text style={styles.label}>Email</Text>
                <View>
                <View 
                // inputWrapper is Object to which function is assigned
                // If our selected input is email 
                //our color should be light blue 
                style={styles.inputWrapper(touched.email?
                    COLORS.lightBlue:
                    COLORS.gray
                )}>

                    <MaterialCommunityIcons
                    name='email-outline'
                    size={25}
                    color={COLORS.gray}
                    />
                    <TextInput
                    value=''
                    placeholder='Enter email'
                    width={"100%"}/>
                    



                </View>
                </View>
                </View>
            </View>
            )
        }}

    </Formik>
</View>)
};

export default SigningIn;
