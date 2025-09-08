import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule,FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MasterService } from '../../services/master.service';
import { IAPIResponseModelPropertyType, IPropertyType } from '../../models/master';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-property-type',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './property-type.component.html',
  styleUrl: './property-type.component.css'
})
export class PropertyTypeComponent implements OnInit{

  form:FormGroup = new FormGroup({

  })

  gridData:IPropertyType[] = []

  masterService= inject(MasterService)

  constructor(){
    this.initializeForm()
  }

  ngOnInit(): void {
    this.getGridData()
  }

  getGridData(){
    Swal.fire({
      title: 'Loading property type data...',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });
    this.masterService.getAllPropertyType().subscribe({
      next:(res:IAPIResponseModelPropertyType)=> {
        Swal.close();
        this.gridData = res.data
        console.log("Property Type Data: ",this.gridData)
      },
      error:(err:any)=> {
        Swal.close();
        console.error("Error fetching property type: ",err)
      }
    })
  }

  initializeForm(item?:IPropertyType){
    this.form = new FormGroup({
      propertTypeId: new FormControl<number>(item ? item.propertTypeId : 0),
      propertyType: new FormControl<string>(item ? item.propertyType : '',[Validators.required,Validators.minLength(5)])
    })
  }

  onSave(){
    this.masterService.savePropertyType(this.form.value).subscribe({
      next:(res:any)=> {
       if(res.result) {
        alert("Record saved")
        this.getGridData()
       } else {
        alert(res.message)
       }
      },
      error:(err:any)=> {
        console.error("Error saving property type: ",err)
      }
    })
  }

  onEdit(item:IPropertyType){
    this.initializeForm(item)
  }

  onUpdate(){
    this.masterService.updatePropertyType(this.form.value).subscribe({
      next:(res:IAPIResponseModelPropertyType)=> {
        if(res.result) {
          alert('Record Updated')
          this.getGridData()
        } else {
          alert(res.message)
        }
      },
      error:(err:any)=> {
        console.error("Error updating property: ",err)
      }
    })
  }

  onDelete(id:number){
    const isDelete = confirm("Are you sure you wanna to delete")
    if(isDelete) {
      this.masterService.deletePropertyType(id).subscribe({
        next:()=> {
          alert("Delete success")
          this.getGridData()
        },
        error:(err:any) => {
          alert("Error deleting data")
          console.error("Error deletig data: ",err)
        }
      })
    }
  }

}