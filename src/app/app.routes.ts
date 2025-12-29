import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Gallery } from './pages/gallery/gallery';
import { Projects } from './pages/projects/projects';
import { Contacts } from './pages/contacts/contacts';
import { Component } from '@angular/core';
import { Error404 } from './pages/error404/error404';



export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'gallery',
    component: Gallery
  },
  {
    path: 'projects',
    component: Projects
  },
  {
    path: 'contacts',
    component: Contacts
  },
  {
    path: '**',
    component: Error404
  },
];
