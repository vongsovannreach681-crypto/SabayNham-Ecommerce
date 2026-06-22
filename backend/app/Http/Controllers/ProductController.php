<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{

    public function index()
    {
        $product = Product::all();
        return \response($product);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tittle'      => 'required|string|max:255',
            'description' => 'nullable|string',
            'costPrice'   => 'required|numeric|min:0',
            'sellPrice'   => 'required|numeric|min:0',
            'image'       => 'required|string',
            'stock'       => 'required|integer|min:0',
        ]);

        $product = Product::create($validated);
        return \response([
            'message'=>'add successful',
            'products'=> $product]
            , 201);
    }

    public function show($id)
    {
        $product = Product::find($id);
        if($product){
            return \response(['products'=> $product],200);
        }
        return \response(['products'=> 'Product not found'],204);

    }

    public function update(Request $request, $id)
    {
        $product = Product::find($id);
        
        if(!$product){
            return \response(['message'=>'Products Not found'], 404);
        }
         $validated = $request->validate([
            'tittle'      => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'costPrice'   => 'nullable|numeric|min:0',
            'sellPrice'   => 'sometimes|required|numeric|min:0',
            'image'       => 'sometimes|required|string',
            'stock'       => 'sometimes|required|integer|min:0',
        ]);
        $product->update($validated);
        return \response(['message'=>'updated successfully', 'api'=> $product], 201);
    }

    public function destroy($id)
    {
        $product = Product::find($id);

        if($product){
            $product->delete();
            return \response([
                'message'=> 'deleted successfully',
            ],201);
        }
        return \response([
                'message'=> 'Products Not found',
            ],404);
    }
}
