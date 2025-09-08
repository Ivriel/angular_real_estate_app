import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Constant } from '../constant/constant';
import { Observable } from 'rxjs';
import { IAPIResponseModelPropertyType, IPropertyType, ISite } from '../models/master';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class MasterService {

  constructor(private http:HttpClient) { }

  getAllPropertyType():Observable<IAPIResponseModelPropertyType>{
    return this.http.get<IAPIResponseModelPropertyType>(Constant.API_END_Point + Constant.METHODS.GET_ALL_PROPERTY_TYPE)
  }

  savePropertyType(obj:any):Observable<IAPIResponseModelPropertyType> {
    const newObj = [obj]
    return this.http.post<IAPIResponseModelPropertyType>(Constant.API_END_Point + Constant.METHODS.POST_PROPERTY_TYPE ,newObj) // karena dari API emaang butuh array
  }

  updatePropertyType(obj:IPropertyType):Observable<IAPIResponseModelPropertyType> {
    return this.http.put<IAPIResponseModelPropertyType>(Constant.API_END_Point + Constant.METHODS.PUT_PROPERTY_TYPE ,obj)
  }

  deletePropertyType(id:number):Observable<IAPIResponseModelPropertyType> {
    return this.http.delete<IAPIResponseModelPropertyType>(Constant.API_END_Point + Constant.METHODS.DELETE_PROPERTY_TYPE + id)
  }

  addSite(obj:ISite):Observable<IAPIResponseModelPropertyType> {
    return this.http.post<IAPIResponseModelPropertyType>(Constant.API_END_Point + Constant.METHODS.POST_ADD_SITES ,obj) // karena dari API emaang butuh array
  }

  getAllSites():Observable<IAPIResponseModelPropertyType>{
    return this.http.get<IAPIResponseModelPropertyType>(Constant.API_END_Point + Constant.METHODS.GET_ALL_SITES)
  }

  updateSites(obj:ISite):Observable<IAPIResponseModelPropertyType> {
    return this.http.put<IAPIResponseModelPropertyType>(Constant.API_END_Point + Constant.METHODS.UPDATE_SITES ,obj)
  }

  deleteSites(id:number):Observable<IAPIResponseModelPropertyType> {
    return this.http.delete<IAPIResponseModelPropertyType>(Constant.API_END_Point + Constant.METHODS.DELETE_SITES + id)
  }

  saveProperty(obj:ISite):Observable<IAPIResponseModelPropertyType> {
    return this.http.post<IAPIResponseModelPropertyType>(Constant.API_END_Point + Constant.METHODS.POST_ADD_PROPERTY_MASTER,obj)
  }

  getAllPropertyMasters():Observable<IAPIResponseModelPropertyType>{
    return this.http.get<IAPIResponseModelPropertyType>(Constant.API_END_Point + Constant.METHODS.GET_ALL_PROPERTY_MASTERS)
  }

  getAllPropertyBySiteId(siteId:number):Observable<IAPIResponseModelPropertyType> {
    return this.http.get<IAPIResponseModelPropertyType>(Constant.API_END_Point + Constant.METHODS.GET_ALL_PROPERTY_BY_SITE_ID + siteId)
  }

  onSaveBooking(obj:ISite):Observable<IAPIResponseModelPropertyType> {
    return this.http.post<IAPIResponseModelPropertyType>(Constant.API_END_Point + Constant.METHODS.POST_PROPERTY_BOOKING,obj)
  }

  GetAllPropertyBookingBySiteId(siteId:number):Observable<IAPIResponseModelPropertyType> {
    return this.http.get<IAPIResponseModelPropertyType>(Constant.API_END_Point + Constant.METHODS.GET_ALL_PROPERTY_BOOKING_BY_SITE_ID + siteId)
  }

}