import axios from "axios"


const AxiosConfig=async(method,url,data)=>{
    try {
     return await axios({method,url,data}).then((res)=>{
            return res
        }).catch((err)=>{
            return err
        })
        
    } catch (error) {
        console.log(error)
        console.log('something errror in axiox')
        
    }
}
export default AxiosConfig