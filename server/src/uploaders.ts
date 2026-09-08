import path from 'path'
import { extname } from 'node:path'
import multer, {diskStorage} from 'multer'


const uploadHandler = multer({
    storage: diskStorage({
        destination: './public/images',
        filename: (req,file,cb) => {
            const name = `${Date.now()}.` + 
                         `${Math.round(Math.random() * 10000)}`;
            const ext = extname(file.originalname)
            cb(null, `${name}${ext}`)             
        }
    }),

    limits: {
        fileSize: 1024 * 1024,
        files: 1,
        fields: 3

    }
})


const addendumUploader = uploadHandler.single('addendum');
export { addendumUploader };




const storage = multer.diskStorage({
    destination: './public/avatar',
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname)
        const filename = `${Date.now()}-${Math.round(Math.random() * 1E9)}${ext}`

        console.log('Avatar filename:', filename)
        console.log('Avatar destination:', path.resolve('./public/avatar'))

        cb(null, filename)
    }
})

export const avatarUpload = multer({
    storage,
    limits: {
        fileSize: 2 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true)
        } else {
            cb(new Error('Only images are allowed'))
        }
    }
})


