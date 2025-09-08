export interface IPropertyType {
    propertTypeId: number;
    propertyType: string;
}

export interface IAPIResponseModelPropertyType {
    message:string;
    result:boolean;
    data:any
}

export class ISite {
  siteId: number;
  siteTitle: string;
  location: string;
  propertyTypeId: number;
  city: string;
  pincode: string;
  state: string;
  totalProperties: string;
  createdDate: Date;
  lastUpdatedDate: Date;

  constructor(){
  this.siteId= 0;
  this.siteTitle= '';
  this.location= '';
  this.propertyTypeId= 0;
  this.city= '';
  this.pincode= '';
  this.state= '';
  this.totalProperties= '';
  this.createdDate= new Date();
  this.lastUpdatedDate= new Date();
  }
}

export interface IProperty {
  propertyId:number;
  propertyNo:number;
  facing:string;
  totalArea:string;
  rate:string;
  siteId:number;
}