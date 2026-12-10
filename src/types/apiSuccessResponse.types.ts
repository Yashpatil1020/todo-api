export interface ApiSuccsessResponse <T>{
    success:true,
    message:string,
    data?:T
}