import axios from 'axios'

export default {
    login(email,password){
        return axios.post('localhost/login/api',{email,password})
    }
}