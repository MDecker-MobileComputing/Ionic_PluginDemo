import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Camera, MediaType } from '@capacitor/camera';
import { afterEach, expect, it, vi } from 'vitest';
import { Seite5Page } from './seite5.page';
import { ToastHelferService } from '../toast-helfer-service';

vi.mock('@capacitor/camera', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@capacitor/camera')>();
  return { ...actual, Camera: { takePhoto: vi.fn() } };
});

describe('Seite5Page', () => {
  let component: Seite5Page;
  let fixture: ComponentFixture<Seite5Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Seite5Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads the captured photo as a full Base64 data URL', async () => {
    const takePhoto = vi.spyOn(Camera, 'takePhoto').mockResolvedValue({
      type: MediaType.Photo,
      saved: false,
      webPath: 'http://localhost/photo',
    });
    const fetchPhoto = vi.fn().mockResolvedValue({
      ok: true,
      blob: async () => new Blob(['photo'], { type: 'image/jpeg' }),
    });
    vi.stubGlobal('fetch', fetchPhoto);

    await component.onButtonAuslesen();

    expect(takePhoto).toHaveBeenCalledWith({ quality: 90, editable: 'in-app' });
    expect(fetchPhoto).toHaveBeenCalledWith('http://localhost/photo');
    expect(component.bildBase64String).toBe('data:image/jpeg;base64,cGhvdG8=');
  });

  it('reports an error when the photo has no web path', async () => {
    vi.spyOn(Camera, 'takePhoto').mockResolvedValue({ type: MediaType.Photo, saved: false });
    const toast = vi.spyOn(TestBed.inject(ToastHelferService), 'zeigeToast').mockResolvedValue();
    const previousImage = component.bildBase64String;

    await component.onButtonAuslesen();

    expect(component.bildBase64String).toBe(previousImage);
    expect(toast).toHaveBeenCalledWith(expect.stringContaining('Das Foto hat keinen Webpfad.'));
  });

  it('reports an error when the photo cannot be loaded', async () => {
    vi.spyOn(Camera, 'takePhoto').mockResolvedValue({
      type: MediaType.Photo,
      saved: false,
      webPath: 'http://localhost/photo',
    });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    const toast = vi.spyOn(TestBed.inject(ToastHelferService), 'zeigeToast').mockResolvedValue();
    const previousImage = component.bildBase64String;

    await component.onButtonAuslesen();

    expect(component.bildBase64String).toBe(previousImage);
    expect(toast).toHaveBeenCalledWith(expect.stringContaining('HTTP 404'));
  });
});
