import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import {auth} from '../firebase';

export default function Signup(){
      const [email, setEmail] = useState('');
      const [password, setPassword] = useState('');
    
      const handleSignup = (e)=> {
          e.preventDefault();
          createUserWithEmailAndPassword(auth, email, password)
              .then(() => {
                  alert('Signup successful');
              })
              .catch((err) => {
                  alert(err.message);
              })
      }
      return (
          <div className="flex justify-center items-center min-h-screen px-4">
              <form onSubmit={handleSignup} className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md">
                  <h1 className="text-2xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-600">Sign Up</h1>
                  <div className="mb-4">
                      <label className="block text-sm font-medium mb-1">Email</label>
                      <input type="email" placeholder="Email" value={email} onChange={(e) => { setEmail(e.target.value) }} className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600" required />
                  </div>
                  <div className="mb-6">
                      <label className="block text-sm font-medium mb-1">Password</label>
                      <input type="password" placeholder="Password" value={password} onChange={(e) => { setPassword(e.target.value) }} className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600" required />
                  </div>
                  <button type="submit" className="w-full btn-gradient text-white py-2 rounded hover:opacity-95 transition">Sign Up</button>
              </form>
          </div>
      )
}