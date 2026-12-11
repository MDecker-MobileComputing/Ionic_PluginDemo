import { Component } from '@angular/core';
import { ToastHelferService } from '../toast-helfer-service';
import { Camera } from '@capacitor/camera';


/**
 * Seite um Foto mit Capacitor-Plugin aufzunehmen:
 * * https://ionicframework.com/docs/native/camera#installation
 * * Plugin hinzufügen: `npm install @capacitor/camera`
 * <br><br>
 *
 * Das Foto wird über den Webpfad geladen und für die Anzeige in einen Base64-Data-URL
 * umgewandelt, wie z.B. unter der folgenden URL beschrieben:
 * https://forum.ionicframework.com/t/how-to-convert-base64-to-image/128190/3?u=mide-42b
 * <br><br>
 *
 * In Datei `app.module.ts` muss `Camera` im Array `providers` hinzugefügt werden.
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
  public bildBase64String = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";


  /**
   * Constructor für *Dependency Injection*.
   */
  constructor( private toastHelferService: ToastHelferService ) { }


  /**
   * Event-Handler für Button "Foto aufnehmen".
   */
  public async onButtonAuslesen() {

    console.log( "Versuche Foto aufzunehmen." );

    try {

      const bild =
          await Camera.takePhoto({
                                  quality     : 90,
                                  editable    : 'in-app'
                                });

      console.log( "Foto von Camera.takePhoto() erhalten." );

      if ( !bild.webPath ) {

        throw new Error( "Das Foto hat keinen Webpfad." );
      }

      const antwort = await fetch( bild.webPath );
      if ( !antwort.ok ) {

        throw new Error( `Foto konnte nicht geladen werden: HTTP ${antwort.status}` );
      }

      const blob = await antwort.blob();
      this.bildBase64String = await new Promise<string>( ( resolve, reject ) => {

        const reader = new FileReader();
        reader.onload = () => {

          if ( typeof reader.result === "string" ) {

            resolve( reader.result );

          } else {

            reject( new Error( "Foto konnte nicht als Data-URL gelesen werden." ) );
          }
        };

        reader.onerror = () => reject( reader.error ?? new Error( "Foto konnte nicht gelesen werden." ) );
        reader.readAsDataURL( blob );
      });

      const bildBase64Substring = this.bildBase64String.substring( 0, 1000 ) + "...";

      console.log( "Foto sollte jetzt angezeigt werden: " + bildBase64Substring );
    }
    catch ( fehler ) {

      this.toastHelferService.zeigeToast( `Fehler bei Verwendung Kamera: ${fehler}` );
    }
  }

}
