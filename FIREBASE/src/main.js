import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js"
import {auth} from './app/firebase.js'
import {loginCheck}from'./app/logincheck.js'
import './app/RegistrarseForm.js'
import './app/ingresar.js'
import './app/salida.js'


onAuthStateChanged(auth, async (user)=>{
    loginCheck(user)
 //if (user){
   // loginCheck(user)
 //} else {

 //}


})