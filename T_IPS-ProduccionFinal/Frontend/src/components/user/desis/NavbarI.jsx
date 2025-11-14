import { Add, DirectNotification, SidebarLeft, Logout } from 'iconsax-react'
import PropTypes from 'prop-types'
import { Link, useNavigate } from "react-router-dom"
import { useState } from 'react'
import clipart from '../../../assets/img_user/png-clipart-united-states-avatar-organization-information-user-avatar-service-computer-wallpaper-thumbnail.png'


function NavbarI({ isOpen, sidebarChange }) {
    const navigate = useNavigate()
    const [isLoggingOut, setIsLoggingOut] = useState(false)


    const handleLogout = async () => {
        try {
            setIsLoggingOut(true)
           
            const keysToRemove = [
                'authToken', 'user', 'refreshToken',
                'userPreferences', 'appSettings', 'cartItems'
            ]
            keysToRemove.forEach(key => localStorage.removeItem(key))
           
            sessionStorage.clear()
           
            document.cookie.split(";").forEach(cookie => {
                const eqPos = cookie.indexOf("=")
                const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie
                document.cookie = `${name.trim()}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`
            })
           
            if ('caches' in window) {
                const cacheNames = await caches.keys()
                await Promise.all(
                    cacheNames.map(cacheName => caches.delete(cacheName))
                )
            }
           
            await new Promise(resolve => setTimeout(resolve, 500))
           
            window.location.href = '/'
           
        } catch (error) {
            console.error('Error al cerrar sesión:', error)
            window.location.href = '/'
        } finally {
            setIsLoggingOut(false)
        }
    }


    return (
        <div>
            <div className='flex p-4 md:p-6 justify-between items-center'>
                <div className='flex items-center justify-between gap-2'>
                    <img
                        src={clipart}
                        alt='User'
                        width={40}
                        height={40}
                        className='rounded-full'/>
                    <div>
                        <p className='text-sm font-semibold text-gray-800'>Nombre usuario</p>
                        <p className='text-xs font-medium text-gray-500'>Usuario</p>
                    </div>
                </div>


                <button onClick={() => sidebarChange(!isOpen)} className='all-center text-gray-500 h-8 w-8 md:hidden'>
                    <SidebarLeft size={16} />
                </button>


                <div className='text-gray-500 hidden md:flex gap-2'>
                    <button className='all-center h-8 w-8 duration-200 hover:bg-gray-100 rounded-lg'>
                        <DirectNotification size={16} />
                    </button>


                    <button
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className='h-8 gap-1 bg-[#00102D] hidden py-1 px-2 duration-200 text-white rounded-lg text-xs md:flex items-center justify-center hover:bg-[#001a3d] disabled:opacity-50 disabled:cursor-not-allowed'>
                        {isLoggingOut ? (
                            <>
                                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                                <span className='hidden md:inline'>Cerrando...</span>
                            </>
                        ) : (
                            <>
                                <Logout size={16} />
                                <span className='hidden md:inline'>Cerrar sesión</span>
                            </>
                        )}
                    </button>
                </div>
            </div>


            <hr className='bg-gray-400 mx-2' />
        </div>
    )
}


NavbarI.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    sidebarChange: PropTypes.func.isRequired,
}


export default NavbarI
