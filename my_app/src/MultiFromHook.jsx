// useForm()
import React from 'react';
import{useForm} from 'react-hook-form';
import { data } from 'react-router-dom';
export default function MultiFromHook() {
  const{register,handleSubmit}=useForm();
  const onSubmit=(data)=>{
    console.log(data);
  };

  return(
    <div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input type="text"
          placeholder='Enter your name'
          {...register("name")} /><br/>

           
          <input type="email"
          placeholder='Enter your email'
          {...register("name")} /><br/>

          <input type="password"
          placeholder='Enter your password'
          {...register("name")} /><br/>

          <button type='Submit'>Submit</button>




        </form>
    </div>
  )





}