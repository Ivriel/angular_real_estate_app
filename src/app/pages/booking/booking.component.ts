import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { map, Observable } from 'rxjs';
import { IProperty, ISite } from '../../models/master';
import { MasterService } from '../../services/master.service';
import { IAPIResponseModelPropertyType } from '../../models/master';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { Modal } from 'bootstrap'; 
@Component({
  selector: 'app-booking',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css'
})
export class BookingComponent {

  sites$:Observable<ISite[]> = new Observable<ISite[]>
  masterService = inject(MasterService)
  siteId:number = 0
  propertyList:any[] = []
  bookingList:any[] = []
  bookingForm:FormGroup = new FormGroup({})
  currentPropertyId:number = 0;

  constructor(){
    this.initializeForm()
    Swal.fire({
      title: 'Loading site data...',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
});
    this.sites$ = this.masterService.getAllSites().pipe(
      map((res:IAPIResponseModelPropertyType)=> {
        Swal.close()
        return res.data
      })
    )
  }
  
  initializeForm(){
    this.bookingForm = new FormGroup({
      bookingId:new FormControl(0),
      propertyId: new FormControl(this.currentPropertyId),
      bookindDate: new FormControl(""),
      bookingRate: new FormControl(""),
      totalAmount: new FormControl(""),
      custId: new FormControl(0),
      name: new FormControl(""),
      mobile: new FormControl(""),
      emailid: new FormControl(""),
      address: new FormControl(""),
    })
  }
  checkIfPropertyAvailable(propertyId: number) {
    return this.bookingList.filter(m => m.propertyId === propertyId);
  }
  
  getProperties(event:Event){
    this.getBookingsBySiteId()
  Swal.fire({
            title: 'Loading property data...',
            allowOutsideClick: false,
            didOpen: () => {
              Swal.showLoading();
            },
    });
    this.masterService.getAllPropertyBySiteId(this.siteId).subscribe({
      next:(res:IAPIResponseModelPropertyType)=> {
        Swal.close()
        this.propertyList = res.data
      },
      error:(err:any)=> {
        Swal.close()
        console.error("Error loading property data: ",err)
      }
    })
  }

  
  openModal(data:IProperty){
    this.currentPropertyId = data.propertyId
    this.initializeForm()
    const modal = document.getElementById('modal')
    if(modal) {    
      const bsModal = new Modal(modal)
      bsModal.show()
    }
  }

   closeModal(){
    const modal = document.getElementById('modal')
    if(modal) {    
      const modalInstance =  Modal.getInstance(modal) || new Modal(modal)
      modalInstance.hide()
    }
  }

  doBooking(){
    Swal.fire({
      title: 'Loading saving booking data...',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
});
    this.masterService.onSaveBooking(this.bookingForm.value).subscribe({
      next:(res:IAPIResponseModelPropertyType) => {
        Swal.close()
        if(res.result) {
          Swal.fire("Booking Saved")
          this.closeModal()
          this.getBookingsBySiteId()
        } else {
          Swal.fire(res.message)
        }
      },
      error:(err:any)=> {
        Swal.close()
        this.closeModal()
        Swal.fire("Error saving booking")
        console.error("Error saving booking: ",err)
      }
    })
  }

  getBookingsBySiteId(){
    Swal.fire({
      title: 'Getting bookings data...',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
});
    this.masterService.GetAllPropertyBookingBySiteId(this.siteId).subscribe({
      next:(res:IAPIResponseModelPropertyType)=> {
        Swal.close()
        if(res.result){
          this.bookingList = res.data
        }
      },
      error:(err:any)=> {
        Swal.close()
        Swal.fire("Error getting bookings by site id")
        console.error("Error getting bookings by site id: ",err)
      }
    })
  }

  
}
