import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from '../../models/Iproduct';
import { ProductService } from '../../services/productSevice.service';
import { SnackBarService } from '../../services/snackBar';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit{
  editObjectPatch!:Iproduct
  constructor(private _poductservice: ProductService, private _snackBar:SnackBarService){}
  ngOnInit(): void {

    this.getEditedProduct()
  }

   @ViewChild('productForm') productForm!:NgForm
  isInEditMode:boolean=false


onAddProduct(){
  if(this.productForm.form.valid){
    let New_Obj:Iproduct={
      ...this.productForm.form.value,
      productId: Date.now().toString()
    }
    this._poductservice.createNewProduct(New_Obj).subscribe({
      next: (data)=>{
        this._snackBar.openSnackBar(data.msg)
        this.productForm.reset()
      }
    })
  }

}
getEditedProduct(){
  this._poductservice.editObjects.subscribe({
    next: (data)=>{
      this.editObjectPatch=data
      this.isInEditMode=true
      this.productForm.form.patchValue(data)
    }
  })
}
onUpdateproduct(){
  if(this.productForm.form.valid){
    let Updated_Obj:Iproduct={
      ...this.productForm.form.value,
      productId: this.editObjectPatch.productId
    }
    this._poductservice.updateProductObj(Updated_Obj).subscribe({
      next: (data)=>{
        this._snackBar.openSnackBar(data.msg)
        this.isInEditMode=false
        this.productForm.reset()
      }
    })
  }

}
}
