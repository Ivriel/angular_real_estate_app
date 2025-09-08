import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormControl, FormGroup, FormsModule,ReactiveFormsModule } from '@angular/forms';
import { IAPIResponseModelPropertyType, IProperty, IPropertyType, ISite } from '../../models/master';
import { map, Observable } from 'rxjs';
import { MasterService } from '../../services/master.service';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-site',
  imports: [FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './site.component.html',
  styleUrl: './site.component.css'
})
export class SiteComponent implements OnInit{

  isFormView = signal<boolean>(false)
  formObj:ISite = new ISite()
  masterService= inject(MasterService)
  gridData:ISite[] = []
  propertyList:IProperty[] = []
  @ViewChild('propertyModel') modal:ElementRef | undefined;
  currentSiteId:number = 0

  propertyType$:Observable<IPropertyType[]> = new Observable<IPropertyType[]>
  propertyForm:FormGroup= new FormGroup({})

  constructor(){
    this.propertyType$ = this.masterService.getAllPropertyType().pipe(
      map((item:IAPIResponseModelPropertyType)=> {
        return item.data
      })
    )
    this.initializeForm()
  }

  ngOnInit(): void {  
    this.getGridData()
  }

  initializeForm(){
    this.propertyForm = new FormGroup({
      propertyId: new FormControl(0),
      propertyNo: new FormControl(''),
      facing:new FormControl(''),
      totalArea: new FormControl(''),
      rate: new FormControl(''),
      siteId: new FormControl(this.currentSiteId)
    })
  }

  toggleView(){
    this.isFormView.set(!this.isFormView())
  }

  onSave(){
      Swal.fire({
        title: 'Loading sending data...',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });
    this.masterService.addSite(this.formObj).subscribe({
      next:(res:IAPIResponseModelPropertyType)=> {
        Swal.close()
        if(res.result) {
          alert("Success adding site")
          Swal.fire('Success')
          this.formObj = new ISite()
          this.getGridData()
          this.isFormView.set(false)
        } else {
          alert(res.message)
        }
      },
      error:(err:any)=> {
        Swal.close()
        console.error("Error adding site: ",err)
        alert("Error adding site")
      }
    })
  }

  getGridData(){
      Swal.fire({
        title: 'Loading property type data...',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });
      this.masterService.getAllSites().subscribe({
        next:(res:IAPIResponseModelPropertyType)=> {
          Swal.close();
          this.gridData = res.data
          console.log("Sites data: ",this.gridData)
        },
        error:(err:any)=> {
          Swal.close();
          console.error("Error fetching sites data: ",err)
        }
      })
    }

    getProperties(){
      Swal.fire({
        title: 'Loading property master data...',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });
      this.masterService.getAllPropertyMasters().subscribe({
        next:(res:IAPIResponseModelPropertyType)=> {
          Swal.close()
          this.propertyList = res.data.filter((m:any)=> m.siteId == this.currentSiteId)
        },
        error:(err:any)=> {
          Swal.close()
          alert("Error loading data property masters")
          console.error("Error loading data property masters: ",err)
        }
      })
    }

    onEdit(data:ISite){
      this.formObj = data
      this.toggleView()
    }

    onDelete(data:ISite){
      const isDelete= confirm("Are you sure you want to delete this data?")
      if(isDelete) {
      Swal.fire({
        title: 'Deleting data..',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });
      this.masterService.deleteSites(data.siteId).subscribe({
        next:(res)=> {
          Swal.close()
         if(res.result) {
           Swal.fire("Success deleting data")
           this.getGridData()
         }
        },
        error:(err:any)=> {
          console.error("Error deleting data: ",err)
          Swal.close()
          Swal.fire("Error deleting data")
        }
      })
      }
    }

    onUpdate(){
      Swal.fire({
        title: 'Updating data..',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });
      this.masterService.updateSites(this.formObj).subscribe({
        next:(res)=> {
          Swal.close()
        if(res.result) {
            Swal.fire('record updated')
            this.formObj = new ISite()
          this.getGridData()
        }
        },
        error:(err:any)=> {
          Swal.close()
          console.error("Error updating site: ",err)
          Swal.fire('error')
        }
      })
    }

    openModal(data:ISite){
      this.currentSiteId = data.siteId
      this.initializeForm()
      this.getProperties()
      if(this.modal) {    
        this.modal.nativeElement.style.display = 'block'
      }
    }

     closeModal(){
      if(this.modal) {    
        this.modal.nativeElement.style.display = 'none'
      }
    }

    onSaveProperty(){
      this.masterService.saveProperty(this.propertyForm.value).subscribe({
        next:(res:IAPIResponseModelPropertyType)=> {
          if(res.result) {
            alert("Record Saved")
            this.getGridData()
            this.closeModal()
            this.isFormView.set(false)
          } else {
            alert(res.message)
          }
        }
      })
    }


}
