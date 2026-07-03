import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { NgOptimizedImage } from '@angular/common';

import { AppRoutingModule } from './app-routing-module'; // Keep your file path
import { App } from './app';
import { Dashboard } from './dashboard/dashboard';
import { DataService } from './data.service';

@NgModule({
  declarations: [App, Dashboard],
  imports: [BrowserModule, AppRoutingModule, NgOptimizedImage, HttpClientModule],
  providers: [DataService],
  bootstrap: [App],
})
export class AppModule {}
