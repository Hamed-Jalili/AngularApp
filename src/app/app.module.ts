import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { UserComponent } from 'src/user/user.component';

import { AppComponent } from './app.component';
import { Switchcase1Component } from './switchcase1/switchcase1.component';
import { Switchcase2Component } from './switchcase2/switchcase2.component';
import { Switchcase3Component } from './switchcase3/switchcase3.component';
import { Switchcase4Component } from './switchcase4/switchcase4.component';
import { StarComponent } from './star/star.component';
import { NgcontentComponent } from './ngcontent/ngcontent.component';

@NgModule({
  declarations: [
    AppComponent,
    UserComponent,
    Switchcase1Component,
    Switchcase2Component,
    Switchcase3Component,
    Switchcase4Component,
    StarComponent,
    NgcontentComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
