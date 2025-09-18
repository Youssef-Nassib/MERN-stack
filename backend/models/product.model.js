import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name:{
    type: String,
    required: true
    },
    price:{
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    },
},{
    timestamps: true // created at update aynd updated at
    
});


const Product = mongoose.model('Product', productSchema); //this is a model called product and should take a look at product schema


export default Product;