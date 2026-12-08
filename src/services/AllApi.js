import AxiosConfig from "./AxiosConfig";
import { BASEURL } from "./BaseUrl";

export const GetUser = async () => {
    return await AxiosConfig("get", `${BASEURL}`, "")
}
export const addUser = async(data)=>{

  return await AxiosConfig('post',`${BASEURL}`,data)

}
export const updateUser = async (id, data) => {
  return await AxiosConfig('put', `${BASEURL}/${id}`, data)
}
export const deleteUser = async (id) => {
  return await AxiosConfig("delete", `${BASEURL}/${id}`, "")
}