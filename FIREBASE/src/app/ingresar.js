import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js"
import { auth } from "./firebase.js"
import {Mostrarmensaje} from './Mostrarmensaje.js'

const signInForm =document.querySelector('#ingresar-form')
signInForm.addEventListener('submit', async e => {
    e.preventDefault()

    const text =signInForm ['ingresar-email'].value;
    const password =signInForm ['ingresar-password'].value;
    try {
     const credentials = await signInWithEmailAndPassword (auth, text, password)
     console.log(credentials) 
     const modal = bootstrap.Modal.getInstance (document.querySelector('#IngresarModal'))
     modal.hide()
     Mostrarmensaje('Bienvenido ' + credentials.user.email)
    } catch (error) {
       
        if (error.code==='auth/wrong-password'){
        Mostrarmensaje ("CONTRASEÑA EQUIVOCADA", "Error")   
        } 
        else if (error.code==='auth/user-not-found')
        {Mostrarmensaje ("USUARIO NO ENCONTRADO", "Error")
        }
        else if (error.code){
        Mostrarmensaje ("ALGO SALIO MAL", "Error") 
        }
    }
    
})