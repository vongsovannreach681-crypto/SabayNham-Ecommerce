<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;


class AuthController extends Controller
{
    public function login(Request $request){
        $validator = Validator::make($request->all(),[
            'name'=> 'required',
            'email'=>'required|email',
            'password'=>'required'
        ]);

        if($validator->fails()){
            return \response([
                'status'=>'false',
                'message'=>$validator->error()
            ], 422);
        }

        $credentails = $request->only('email', 'password');
        if(Auth::attempt($credentails)){
            $token = Auth::user()->createToken('API Token')->plainTextToken;
            return \response([
                'status'=> 'true',
                'Message'=>'login successfull',
                'token'=>$token
            ], 201);
        }
        return \response([
                'status'=> 'false',
                'Message'=>'login false'
                
            ], 401);
    }

    public function register(Request $request){
        $validator = Validator::make($request->all(), [
            'name'=> 'required',
            'email'=>'required|email|unique:users,email',
            'password'=>'required|min:5'
        ]);

        if($validator->fails()){
            return \response([
                'status'=>'false',
                'message'=>$validator->error()
            ], 422);
        }

        $user = new User();
        $user->name = $request->name;
        $user->email = $request->email;
        $user->password = Hash::make($request->password);
        $user->save();

        // create token

        $token = $user->createToken('API Token')->plainTextToken;

        return \response([
            'status'=> 'true',
            'Message'=>'register successfull',
            'token'=>$token
        ], 201);

    }
    public function logout(){
        Auth::user()->tokens()->delete();
        return \response([
            'status'=> 'true',
            'Message'=>'logout successfull',
            'token'=>$token
        ], 200);
    }
}
