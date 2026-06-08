import { Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";

@Injectable({
    providedIn: 'root'
}
)
export class SnackBarService{
    constructor(private  _sanckBar:MatSnackBar){

    }

    openSnackBar(msg:string){

        this._sanckBar.open(msg, "Closse",{
            horizontalPosition:'center',
            verticalPosition:'bottom',
            duration:3000
        })
    }
}