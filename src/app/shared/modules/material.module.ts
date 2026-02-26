import { NgModule } from "@angular/core";
import { MatButtonModule} from '@angular/material/button'
import { MatIconModule} from '@angular/material/icon'
import { MatDialogModule} from '@angular/material/dialog'
import { MatSnackBarModule} from '@angular/material/snack-bar'
import { MatCardModule} from '@angular/material/card'
import { MatChipsModule } from '@angular/material/chips'
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'

let matArr = [MatButtonModule, MatIconModule, MatDialogModule, MatSnackBarModule, MatCardModule, MatChipsModule, MatProgressSpinnerModule]

@NgModule({
    imports : [...matArr],
    exports : [...matArr]
})
export class MaterialModule{}