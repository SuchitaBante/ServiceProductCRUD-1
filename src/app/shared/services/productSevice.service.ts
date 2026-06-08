import { Injectable } from "@angular/core";
import { Observable, of, Subject } from "rxjs";
import { Iproduct } from "../models/Iproduct";
import { Ires } from "../models/Iproduct";

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private editproductObjSub$: Subject<Iproduct> = new Subject<Iproduct>();
  editObjects: Observable<Iproduct> = this.editproductObjSub$.asObservable()

  prodArr: Array<Iproduct> = [{
    productId: "P101",
    productName: "Laptop",
    brand: "Dell",
    price: 55000
  },
  {
    productId: "P102",
    productName: "Mobile",
    brand: "Samsung",
    price: 25000
  },
  {
    productId: "P103",
    productName: "Headphones",
    brand: "Sony",
    price: 3500
  },
  {
    productId: "P104",
    productName: "Smart Watch",
    brand: "Apple",
    price: 32000
  },
  {
    productId: "P105",
    productName: "Keyboard",
    brand: "Logitech",
    price: 1800
  },
  {
    productId: "P106",
    productName: "Monitor",
    brand: "LG",
    price: 12000
  }
  ];
  fetchAllProducts(): Observable<Iproduct[]> {
    return of(this.prodArr)
  }
  createNewProduct(newObj: Iproduct): Observable<Ires<Iproduct>> {
    this.prodArr.unshift(newObj)
    return of({
      msg: `The Product with Id ${newObj.productId} is Created Successfully...!!!`,
      data: newObj
    })

  }
  editproductObj(editObj: Iproduct) {
    this.editproductObjSub$.next(editObj)

  }
  updateProductObj(updatObj: Iproduct) {
    let GETINDEX = this.prodArr.findIndex((p) => p.productId === updatObj.productId)
    this.prodArr[GETINDEX] = updatObj
    return of({
      msg: `The Product with Id ${updatObj.productId}is Updated successfully..!!!!`,
      data: updatObj
    })

  }
  removeProduct(removeId: string){
let GETINDEX = this.prodArr.findIndex((p)=> p.productId===removeId)
let arr= this.prodArr. splice(GETINDEX,1)
return of ({
  msg:`The Product with id ${removeId} is removed successfully...!!!`,
  data: arr [0]
})
  }
}