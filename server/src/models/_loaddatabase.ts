import {connect, Schema, Model, model} from 'mongoose';

const dbName = process.env.DBNAME!
const URL = process.env.URL!


const scUser = new Schema({
    username:{
        type: String,
        index: true
    },
    password: Buffer,
    salt: Buffer,
    refreshTokenHash: {
        type: String,
        default: null
    },
    avatar: {
        type: String,
        default: null
    }
},
{
    versionKey: false
})


const scProduct = new Schema({
    title: {
        type: String,
        index: true
    },
    price: {
        type: Number,
        required: true

    },
    img: {
        type: String,
        required: true
    }

},
{
    versionKey: false
})


const scShopping = new Schema({
    user: Schema.Types.ObjectId,
    product: {
        type: Schema.Types.ObjectId,
        ref: 'Product'
    },
    quantity: {
        type: Number,
        default: 1
    }
},
{
    versionKey: false
})

let User: Model<any>
let Product: Model<any>
let Shopping: Model<any>

export async function connectToDB() {
    await connect(URL, {dbName: dbName})
    User = model('User', scUser)
    Product = model('Product', scProduct)
    Shopping = model('Shopping', scShopping)
}

export {User, Product, Shopping}