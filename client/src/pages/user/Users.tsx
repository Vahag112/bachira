import { useContext } from 'react'
import './Users.scss'
import { CiUser } from 'react-icons/ci'
import { AuthContext, baseUrl} from '../../utility'

export default function Users() {
    const { user, acceptUser } = useContext(AuthContext)


    
    async function addAvatar(file: File) {
        const formData = new FormData()
        
        formData.append('avatar', file)

        const response = await fetch(`${baseUrl}/avatar`, {
            method: 'PUT',
            credentials: 'include',
            body: formData
        })

        if (response.ok) {
            const data = await response.json()

            acceptUser(data)
        }
    }

    function handleImageChange( e: React.ChangeEvent<HTMLInputElement>) {
        const file = e?.target.files?.[0]
        console.log(e.target.files?.[0])


        if (!file) return;

        addAvatar(file)

    }

    async function deleteAvatar(id:string) {
        const response = await fetch(`${baseUrl}/avatar/${id}`, {
            method: 'DELETE',
            credentials: 'include'
        })

        if(response.ok){
            const data = await response.json()
           acceptUser({
            ...user!,
            avatar: data
           })
        }else{
            alert(response.status + ": " + response.statusText)
        }
    }

    return (
        <div className='users'>
            <div className="container">
                <div className="content">

                    <label className="user" style={user ? { cursor: 'default' } : { cursor: 'pointer' }}>
                        {user?.avatar ? (
                            <>
                                <button onClick={() => {
                                    deleteAvatar(user.id)
                                    
                                }}>X</button>
                                <img
                                    src={`${baseUrl}/avatar/${user.avatar}`}
                                    alt="User avatar"
                                />
                            </>
                        ) : (
                            <CiUser />
                        )}

                        {!user?.avatar && <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                        />}
                    </label>

                    <h2>{user?.username}</h2>

                </div>
            </div>
        </div>
    )
}