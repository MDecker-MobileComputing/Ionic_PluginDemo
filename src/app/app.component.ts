import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {

  protected readonly appPages = [
      { title: 'Über die App'  , url: '/seite1', icon: 'information'   },
      { title: 'Batteriestatus', url: '/seite2', icon: 'battery-half'  },
      { title: 'Netzwerkstatus', url: '/seite3', icon: 'git-network'   },
      { title: 'Adressbuch'    , url: '/seite4', icon: 'people-circle' },
      { title: 'Kamera'        , url: '/seite5', icon: 'camera'        }
  ];

}
