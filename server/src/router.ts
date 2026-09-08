import { Router } from "express";
import { handleErrors, isGuest, isLoggedIn, loadCurrentUser } from "./middleware.js";
import { loginV, registerV } from "./validator.js";
import { avatar, login, logout, refresh, register, removeAvatar } from "./controllers/users.js";
import { products } from "./controllers/products.js";
import { error500handler, mainErrorHandler, notFoundHandler } from "./errorhandlers.js";
import { decreaseShopping, increaseShopping, removeShopping, shopping, shoppingPage } from "./controllers/shopping.js";
import { avatarUpload } from "./uploaders.js";
const router = Router()


router.use(loadCurrentUser)

router.post('/register', isGuest, registerV,  handleErrors, register)
router.post('/login', isGuest, loginV, handleErrors, login)
router.post('/refresh', refresh)
router.post('/logout', logout)

router.put('/avatar', isLoggedIn, avatarUpload.single('avatar'), avatar)


router.get('/me',(req, res) => {
    if(!req.user){
        return res.sendStatus(401)
    }
    res.status(200).json({
        username: req.user.username,
        avatar: req.user.avatar,
        id: req.user.id
    })
})

router.get('/shopping',isLoggedIn ,  shoppingPage)
router.get('/', products)


router.post('/:id', isLoggedIn, shopping )
router.delete('/shopping/:id',isLoggedIn , removeShopping)
router.delete('/avatar/:id', isLoggedIn, removeAvatar)
router.put('/shopping/:id/increase', isLoggedIn, increaseShopping)
router.put('/shopping/:id/decrease', isLoggedIn, decreaseShopping)

router.use(notFoundHandler)
router.use(mainErrorHandler, error500handler)


export default router