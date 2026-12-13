import { Component, ChangeDetectorRef } from '@angular/core';
import { Camera } from '@capacitor/camera';
import type { TakePhotoOptions } from '@capacitor/camera';

import { ToastHelferService } from '../toast-helfer-service';


/**
 * Seite um Foto mit Capacitor-Plugin aufzunehmen:
 * * https://ionicframework.com/docs/native/camera#installation
 * * Plugin hinzufügen: `npm install @capacitor/camera`
 * <br><br>
 *
 * Im Browser verwendet das Plugin eine Dateiauswahl, falls keine PWA-Kamerakomponente installiert ist.
 */
@Component({
  selector: 'app-seite5',
  templateUrl: './seite5.page.html',
  styleUrls: ['./seite5.page.scss'],
  standalone: false
})
export class Seite5Page {

  /**
   * Default-Wert ist ein möglichst kleinstes Bild mit nur einem transparentem Punkt in Base64-Darstellung.
   * (gif statt jpeg wie später das Foto, weil damit ein kürzerer String möglich ist).
   * Lösung nach https://stackoverflow.com/a/9967193/1364368
   * Base64 ist eine Kodierung (keine Verschlüsselung!), um binäre Daten (z.B. ein JPEG/GIF-Bild)
   * nur mit ASCII-Zeichen darzustellen.
   */
  public bildBase64String = "";


  /**
   * Constructor für *Dependency Injection*.
   */
  constructor( private toastHelferService: ToastHelferService,
               private changeDetectorRef : ChangeDetectorRef
             ) { }


  /**
   * Event-Handler für Button "Foto aufnehmen".
   */
  public async onButtonAuslesen() {

    console.log( "Versuche Foto aufzunehmen." );

    try {

      const cameraKonfigObjekt: TakePhotoOptions = {
                                                     quality         : 90,
                                                     editable        : "no",
                                                     includeMetadata : false,
                                                   };

      const bild = await Camera.takePhoto( cameraKonfigObjekt );

      console.log( "Foto von Camera.takePhoto() erhalten." );

      if ( !bild.thumbnail ) {

        throw new Error( "Das Foto hat keinen Thumbnail." );
      }

      this.bildBase64String = "data:image/gif;base64," + bild.thumbnail;

      console.log( "Foto sollte jetzt angezeigt werden." );

    }
    catch ( fehler ) {

      this.toastHelferService.zeigeToast( `Fehler bei Verwendung Kamera: ${fehler}` );
    }
    finally {

      this.changeDetectorRef.markForCheck();
    }
  }

}
