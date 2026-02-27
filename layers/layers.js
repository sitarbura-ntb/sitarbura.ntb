ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([115.713863, -9.310729, 119.424263, -7.878968]);
var wms_layers = [];


        var lyr_GoogleEarth_0 = new ol.layer.Tile({
            'title': 'Google Earth',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1 = new ol.format.GeoJSON();
var features_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1 = format_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1.readFeatures(json_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1.addFeatures(features_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1);
var lyr_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1, 
                style: style_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1,
                popuplayertitle: 'Ketentuan Kegiatan Pemanfaatan Ruang yang Diizinkan, Bersyarat dan Dilarang (Link Download)',
                interactive: true,
                title: '<img src="styles/legend/KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1.png" /> Ketentuan Kegiatan Pemanfaatan Ruang yang Diizinkan, Bersyarat dan Dilarang (Link Download)'
            });
var format_JenisPolaRuang_2 = new ol.format.GeoJSON();
var features_JenisPolaRuang_2 = format_JenisPolaRuang_2.readFeatures(json_JenisPolaRuang_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_JenisPolaRuang_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JenisPolaRuang_2.addFeatures(features_JenisPolaRuang_2);
var lyr_JenisPolaRuang_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JenisPolaRuang_2, 
                style: style_JenisPolaRuang_2,
                popuplayertitle: 'Jenis Pola Ruang',
                interactive: true,
    title: 'Jenis Pola Ruang<br />\
    <img src="styles/legend/JenisPolaRuang_2_0.png" /> Badan Air<br />\
    <img src="styles/legend/JenisPolaRuang_2_1.png" /> Kawasan yang Memberikan Perlindungan terhadap Kawasan Bawahannya<br />\
    <img src="styles/legend/JenisPolaRuang_2_2.png" /> Kawasan yang Memberikan Perlindungan terhadap Kawasan Bawahannya/Kawasan Pertanian<br />\
    <img src="styles/legend/JenisPolaRuang_2_3.png" /> Kawasan yang Memberikan Perlindungan terhadap Kawasan Bawahannya/Kawasan Peruntukan Industri<br />\
    <img src="styles/legend/JenisPolaRuang_2_4.png" /> Kawasan Konservasi<br />\
    <img src="styles/legend/JenisPolaRuang_2_5.png" /> Kawasan Konservasi/Kawasan Pariwisata<br />\
    <img src="styles/legend/JenisPolaRuang_2_6.png" /> Kawasan Konservasi/Kawasan Permukiman<br />\
    <img src="styles/legend/JenisPolaRuang_2_7.png" /> Kawasan Konservasi/Kawasan Pertanian<br />\
    <img src="styles/legend/JenisPolaRuang_2_8.png" /> Kawasan Pencadangan Konservasi di Laut<br />\
    <img src="styles/legend/JenisPolaRuang_2_9.png" /> Kawasan Ekosistem Mangrove<br />\
    <img src="styles/legend/JenisPolaRuang_2_10.png" /> Kawasan Hutan Produksi<br />\
    <img src="styles/legend/JenisPolaRuang_2_11.png" /> Kawasan Hutan Produksi/Kawasan Permukiman<br />\
    <img src="styles/legend/JenisPolaRuang_2_12.png" /> Kawasan Hutan Produksi/Kawasan Pertahanan dan Keamanan<br />\
    <img src="styles/legend/JenisPolaRuang_2_13.png" /> Kawasan Hutan Produksi/Kawasan Peruntukan Industri<br />\
    <img src="styles/legend/JenisPolaRuang_2_14.png" /> Kawasan Pertanian<br />\
    <img src="styles/legend/JenisPolaRuang_2_15.png" /> Kawasan Perikanan<br />\
    <img src="styles/legend/JenisPolaRuang_2_16.png" /> Kawasan Pergaraman<br />\
    <img src="styles/legend/JenisPolaRuang_2_17.png" /> Kawasan Pertambangan dan Energi<br />\
    <img src="styles/legend/JenisPolaRuang_2_18.png" /> Kawasan Peruntukan Industri<br />\
    <img src="styles/legend/JenisPolaRuang_2_19.png" /> Kawasan Pariwisata<br />\
    <img src="styles/legend/JenisPolaRuang_2_20.png" /> Kawasan Permukiman<br />\
    <img src="styles/legend/JenisPolaRuang_2_21.png" /> Kawasan Pembuangan Hasil Pengerukan di Laut<br />\
    <img src="styles/legend/JenisPolaRuang_2_22.png" /> Kawasan Transportasi<br />\
    <img src="styles/legend/JenisPolaRuang_2_23.png" /> Kawasan Pertahanan dan Keamanan<br />' });
var format_KetentuanKhususKawasanSempadanPantai_3 = new ol.format.GeoJSON();
var features_KetentuanKhususKawasanSempadanPantai_3 = format_KetentuanKhususKawasanSempadanPantai_3.readFeatures(json_KetentuanKhususKawasanSempadanPantai_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KetentuanKhususKawasanSempadanPantai_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KetentuanKhususKawasanSempadanPantai_3.addFeatures(features_KetentuanKhususKawasanSempadanPantai_3);
var lyr_KetentuanKhususKawasanSempadanPantai_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KetentuanKhususKawasanSempadanPantai_3, 
                style: style_KetentuanKhususKawasanSempadanPantai_3,
                popuplayertitle: 'Ketentuan Khusus Kawasan Sempadan Pantai',
                interactive: true,
                title: '<img src="styles/legend/KetentuanKhususKawasanSempadanPantai_3.png" /> Ketentuan Khusus Kawasan Sempadan Pantai'
            });
var format_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4 = new ol.format.GeoJSON();
var features_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4 = format_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4.readFeatures(json_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4.addFeatures(features_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4);
var lyr_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4, 
                style: style_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4,
                popuplayertitle: 'Ketentuan Khusus Kawasan Pertanian Pangan Berkelanjutan (KP2B)',
                interactive: true,
                title: '<img src="styles/legend/KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4.png" /> Ketentuan Khusus Kawasan Pertanian Pangan Berkelanjutan (KP2B)'
            });
var format_WilayahPerairan_5 = new ol.format.GeoJSON();
var features_WilayahPerairan_5 = format_WilayahPerairan_5.readFeatures(json_WilayahPerairan_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_WilayahPerairan_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahPerairan_5.addFeatures(features_WilayahPerairan_5);
var lyr_WilayahPerairan_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahPerairan_5, 
                style: style_WilayahPerairan_5,
                popuplayertitle: 'Wilayah Perairan',
                interactive: true,
    title: 'Wilayah Perairan<br />\
    <img src="styles/legend/WilayahPerairan_5_0.png" /> Perairan Kawasan Alas<br />\
    <img src="styles/legend/WilayahPerairan_5_1.png" /> Perairan Kawasan Gili Indah<br />\
    <img src="styles/legend/WilayahPerairan_5_2.png" /> Perairan Kawasan Gili Sulat<br />\
    <img src="styles/legend/WilayahPerairan_5_3.png" /> Perairan Kawasan Kayangan<br />\
    <img src="styles/legend/WilayahPerairan_5_4.png" /> Perairan Kawasan Kuta<br />\
    <img src="styles/legend/WilayahPerairan_5_5.png" /> Perairan Kawasan Labuhan Haji<br />\
    <img src="styles/legend/WilayahPerairan_5_6.png" /> Perairan Kawasan Labuhan Lombok<br />\
    <img src="styles/legend/WilayahPerairan_5_7.png" /> Perairan Kawasan Laut Flores Bima Dompu<br />\
    <img src="styles/legend/WilayahPerairan_5_8.png" /> Perairan Kawasan Laut Flores Dompu<br />\
    <img src="styles/legend/WilayahPerairan_5_9.png" /> Perairan Kawasan Laut Flores Lombok<br />\
    <img src="styles/legend/WilayahPerairan_5_10.png" /> Perairan Kawasan Laut Flores Sumbawa<br />\
    <img src="styles/legend/WilayahPerairan_5_11.png" /> Perairan Kawasan Lembar<br />\
    <img src="styles/legend/WilayahPerairan_5_12.png" /> Perairan Kawasan Maluk<br />\
    <img src="styles/legend/WilayahPerairan_5_13.png" /> Perairan Kawasan Pantura Sumbawa<br />\
    <img src="styles/legend/WilayahPerairan_5_14.png" /> Perairan Kawasan Samudera Hindia Cempi Waworada<br />\
    <img src="styles/legend/WilayahPerairan_5_15.png" /> Perairan Kawasan Samudera Hindia Lombok<br />\
    <img src="styles/legend/WilayahPerairan_5_16.png" /> Perairan Kawasan Samudera Hindia Sumba Dompu<br />\
    <img src="styles/legend/WilayahPerairan_5_17.png" /> Perairan Kawasan Sape<br />\
    <img src="styles/legend/WilayahPerairan_5_18.png" /> Perairan Kawasan Selat Lombok<br />\
    <img src="styles/legend/WilayahPerairan_5_19.png" /> Perairan Kawasan Teluk Bima<br />\
    <img src="styles/legend/WilayahPerairan_5_20.png" /> Perairan Kawasan Teluk Cempi<br />\
    <img src="styles/legend/WilayahPerairan_5_21.png" /> Perairan Kawasan Teluk Ekas<br />\
    <img src="styles/legend/WilayahPerairan_5_22.png" /> Perairan Kawasan Teluk Jukung<br />\
    <img src="styles/legend/WilayahPerairan_5_23.png" /> Perairan Kawasan Teluk Saleh<br />\
    <img src="styles/legend/WilayahPerairan_5_24.png" /> Perairan Kawasan Teluk Sanggar<br />\
    <img src="styles/legend/WilayahPerairan_5_25.png" /> Perairan Kawasan Teluk Sepi<br />\
    <img src="styles/legend/WilayahPerairan_5_26.png" /> Perairan Kawasan Waworada<br />' });
var format_WilayahAdministrasi_6 = new ol.format.GeoJSON();
var features_WilayahAdministrasi_6 = format_WilayahAdministrasi_6.readFeatures(json_WilayahAdministrasi_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_WilayahAdministrasi_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahAdministrasi_6.addFeatures(features_WilayahAdministrasi_6);
var lyr_WilayahAdministrasi_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahAdministrasi_6, 
                style: style_WilayahAdministrasi_6,
                popuplayertitle: 'Wilayah Administrasi',
                interactive: true,
    title: 'Wilayah Administrasi<br />\
    <img src="styles/legend/WilayahAdministrasi_6_0.png" /> Kabupaten Bima<br />\
    <img src="styles/legend/WilayahAdministrasi_6_1.png" /> Kabupaten Dompu<br />\
    <img src="styles/legend/WilayahAdministrasi_6_2.png" /> Kabupaten Lombok Barat<br />\
    <img src="styles/legend/WilayahAdministrasi_6_3.png" /> Kabupaten Lombok Tengah<br />\
    <img src="styles/legend/WilayahAdministrasi_6_4.png" /> Kabupaten Lombok Timur<br />\
    <img src="styles/legend/WilayahAdministrasi_6_5.png" /> Kabupaten Lombok Utara<br />\
    <img src="styles/legend/WilayahAdministrasi_6_6.png" /> Kabupaten Sumbawa<br />\
    <img src="styles/legend/WilayahAdministrasi_6_7.png" /> Kabupaten Sumbawa Barat<br />\
    <img src="styles/legend/WilayahAdministrasi_6_8.png" /> Kota Bima<br />\
    <img src="styles/legend/WilayahAdministrasi_6_9.png" /> Kota Mataram<br />' });

lyr_GoogleEarth_0.setVisible(true);lyr_WilayahAdministrasi_6.setVisible(true);lyr_WilayahPerairan_5.setVisible(true);lyr_JenisPolaRuang_2.setVisible(true);lyr_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4.setVisible(true);lyr_KetentuanKhususKawasanSempadanPantai_3.setVisible(true);lyr_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1.setVisible(true);
var layersList = [lyr_GoogleEarth_0,lyr_WilayahAdministrasi_6,lyr_WilayahPerairan_5,lyr_JenisPolaRuang_2,lyr_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4,lyr_KetentuanKhususKawasanSempadanPantai_3,lyr_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1];
lyr_WilayahAdministrasi_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KABUPATEN/': 'KABUPATEN/', });
lyr_WilayahPerairan_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'WADMKK': 'WADMKK', 'layer': 'layer', 'path': 'path', });
lyr_JenisPolaRuang_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'layer': 'layer', 'path': 'path', 'Ketentuan': 'Ketentuan', });
lyr_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'Ketentuan': 'Ketentuan', });
lyr_KetentuanKhususKawasanSempadanPantai_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KSMPDN': 'KSMPDN', });
lyr_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KUZ': 'KUZ', });
lyr_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1.set('fieldImages', {'OBJECTID': 'Hidden', 'KUZ': 'TextEdit', });
lyr_JenisPolaRuang_2.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', 'layer': 'Hidden', 'path': 'Hidden', 'Ketentuan': 'Hidden', });
lyr_KetentuanKhususKawasanSempadanPantai_3.set('fieldImages', {'OBJECTID': 'Hidden', 'KSMPDN': 'TextEdit', });
lyr_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', 'Ketentuan': 'Hidden', });
lyr_WilayahPerairan_5.set('fieldImages', {'OBJECTID': 'Hidden', 'WADMKK': 'TextEdit', 'layer': 'Hidden', 'path': 'Hidden', });
lyr_WilayahAdministrasi_6.set('fieldImages', {'OBJECTID': 'Hidden', 'KABUPATEN/': 'TextEdit', });
lyr_KetentuanKegiatanPemanfaatanRuangyangDiizinkanBersyaratdanDilarangLinkDownload_1.set('fieldLabels', {'KUZ': 'no label', });
lyr_JenisPolaRuang_2.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_KetentuanKhususKawasanSempadanPantai_3.set('fieldLabels', {'KSMPDN': 'no label', });
lyr_KetentuanKhususKawasanPertanianPanganBerkelanjutanKP2B_4.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_WilayahPerairan_5.set('fieldLabels', {'WADMKK': 'no label', });
lyr_WilayahAdministrasi_6.set('fieldLabels', {'KABUPATEN/': 'no label', });
lyr_WilayahAdministrasi_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});