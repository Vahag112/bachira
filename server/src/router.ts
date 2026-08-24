import { Router } from "express";
import { handleErrors, isGuest, isLoggedIn, loadCurrentUser } from "./middleware.js";
import { loginV, registerV } from "./validator.js";
import { login, logout, refresh, register } from "./controllers/users.js";
import { products } from "./controllers/products.js";
import { error500handler, mainErrorHandler, notFoundHandler } from "./errorhandlers.js";
import { removeShopping, shopping, shoppingPage } from "./controllers/shopping.js";
const router = Router()


router.use(loadCurrentUser)

router.post('/register', isGuest, registerV,  handleErrors, register)
router.post('/login', isGuest, loginV, handleErrors, login)
router.post('/refresh', refresh)
router.post('/logout', logout)




router.get('/me',(req, res) => {
    if(!req.user){
        return res.sendStatus(401)
    }
    res.status(200).json({
        username: req.user.username
    })
})

router.get('/shopping',isLoggedIn ,  shoppingPage)
router.get('/', products)


router.post('/:id', isLoggedIn, shopping )
router.delete('/shopping/:id',isLoggedIn , removeShopping)
router.use(notFoundHandler)
router.use(mainErrorHandler, error500handler)


export default router