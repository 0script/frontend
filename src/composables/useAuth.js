import { ref } from "vue"
import authService from '../services/authService'
import { useRouter } from "vue-router"

export default function useAuth(){
    const router = useRouter()
    const error = ref('')
    const loading = ref(false)

    const login = async (email,password) => {
        loading.value = true
        error.value = ''
        
        try {
            await authService.login(email,password)
            router.push('/')
        } catch (err) {
            error.value = err.response?.data?.message || 'Login failed'
        }finally{
            loading.value = false
        }

    }
}