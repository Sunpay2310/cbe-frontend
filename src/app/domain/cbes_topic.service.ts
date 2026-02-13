import { HttpClient } from "@angular/common/http";
import { Injectable, Inject } from "@angular/core";
import { catchError, throwError } from "rxjs";
import CbesTopic from "../models/cbes_topic.model";
import MyResponse from "../models/res/response.model";
// import { MyResponse } from "../models/response.model";
// import MyResponse from "../models/response.model";
@Injectable(
    {
        providedIn: 'root'
    }
)

export class CBEsTopicService {
    constructor(@Inject(HttpClient) private http: HttpClient) { }

    readonly baseURL = "http://localhost:5077/cbestopic";

    getAll() {
        // return this.http.get<MyResponse<Album[]>>(this.baseURL).pipe(catchError(this.errorHandler))
        return this.http.get<MyResponse<CbesTopic[]>>(this.baseURL).pipe(catchError(this.errorHandler))
    };

    get(id:number | string) {
        // return this.http.get<MyResponse<Album[]>>(this.baseURL).pipe(catchError(this.errorHandler))
        return this.http.get<MyResponse<CbesTopic>>(this.baseURL+"/"+id).pipe(catchError(this.errorHandler))
    };

    post(topic: CbesTopic) {
        return this.http.post<MyResponse<CbesTopic>>(this.baseURL, topic).pipe(catchError(this.errorHandler))
    }

    put(topic: CbesTopic) {
        return this.http.put<MyResponse<CbesTopic>>(this.baseURL, topic).pipe(catchError(this.errorHandler))
    }

    delete(id: number | string) {
        return this.http.delete<MyResponse<CbesTopic>>(this.baseURL + "/" + id).pipe(catchError(this.errorHandler))
    }

    errorHandler(err: any) {
        let errorMessage = ''
        if (err.error instanceof ErrorEvent) {
            errorMessage = err.error.message
        } else {
            errorMessage = `Error Code: ${err.status}\nMessage: ${err.message}`
        }
        return throwError(errorMessage)
    }

}