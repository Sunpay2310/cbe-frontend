export default class MyResponse<da> {
    status: number = 0;
    message: string = "";
    data!: da;
}
// export interface MyResponse<da> {
//     status: number;
//     message: string;
//     data: da;
// }