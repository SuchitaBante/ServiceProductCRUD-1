import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/Iproduct';
import { ProductService } from '../../services/productSevice.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackBarService } from '../../services/snackBar';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  constructor(private _postservice: ProductService, private _matDialog:MatDialog, private _snackBar:SnackBarService){}

  ngOnInit(): void {
  this.getAll()
  }
getAllProducts!:Iproduct[]

TrackByFun(index:number, item:Iproduct){
  return item.productId
}
getAll(){
  this._postservice.fetchAllProducts().subscribe({
    next: (data)=>{
      this.getAllProducts=data
    }
  })
}


onEditProduct(editObj:Iproduct){
  this._postservice.editproductObj(editObj)

}
onRemoveProduct(removeId:string){
  let config= new MatDialogConfig();
  config.width='400'
  config.disableClose=true
  config.data=` Are you sure you want to remove the Id ${removeId}...?`

  let _matRef=this._matDialog.open(GetConfirmComponent, config);
  _matRef.afterClosed().subscribe((GetConfirm =>{
    if (GetConfirm){
      this._postservice.removeProduct(removeId).subscribe({
        next: (data)=>{
        this._snackBar.openSnackBar(data.msg)
        
        }, 
        error: (err)=>{
          this._snackBar.openSnackBar(err)
        }
      })
    }
  }))

  
}
}
