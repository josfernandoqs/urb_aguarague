var wms_layers = [];


        var lyr_Satellite_0 = new ol.layer.Tile({
            'title': 'Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleSatelliteHybrid_1 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_manzanos_2 = new ol.format.GeoJSON();
var features_manzanos_2 = format_manzanos_2.readFeatures(json_manzanos_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_manzanos_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_manzanos_2.addFeatures(features_manzanos_2);
var lyr_manzanos_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_manzanos_2, 
                style: style_manzanos_2,
                popuplayertitle: 'manzanos',
                interactive: false,
                title: '<img src="styles/legend/manzanos_2.png" /> manzanos'
            });
var format_reaUrbanaHomologada_3 = new ol.format.GeoJSON();
var features_reaUrbanaHomologada_3 = format_reaUrbanaHomologada_3.readFeatures(json_reaUrbanaHomologada_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reaUrbanaHomologada_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reaUrbanaHomologada_3.addFeatures(features_reaUrbanaHomologada_3);
var lyr_reaUrbanaHomologada_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reaUrbanaHomologada_3, 
                style: style_reaUrbanaHomologada_3,
                popuplayertitle: 'Área Urbana Homologada',
                interactive: false,
                title: '<img src="styles/legend/reaUrbanaHomologada_3.png" /> Área Urbana Homologada'
            });
var format_Poligonos_4 = new ol.format.GeoJSON();
var features_Poligonos_4 = format_Poligonos_4.readFeatures(json_Poligonos_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Poligonos_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Poligonos_4.addFeatures(features_Poligonos_4);
var lyr_Poligonos_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Poligonos_4, 
                style: style_Poligonos_4,
                popuplayertitle: 'Poligonos',
                interactive: true,
                title: '<img src="styles/legend/Poligonos_4.png" /> Poligonos'
            });
var format_predio_line_5 = new ol.format.GeoJSON();
var features_predio_line_5 = format_predio_line_5.readFeatures(json_predio_line_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_predio_line_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_predio_line_5.addFeatures(features_predio_line_5);
var lyr_predio_line_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_predio_line_5,
maxResolution:0.21003349614196473,
 
                style: style_predio_line_5,
                popuplayertitle: 'predio_line',
                interactive: true,
                title: '<img src="styles/legend/predio_line_5.png" /> predio_line'
            });
var format_Eje_Vas_6 = new ol.format.GeoJSON();
var features_Eje_Vas_6 = format_Eje_Vas_6.readFeatures(json_Eje_Vas_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Eje_Vas_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Eje_Vas_6.addFeatures(features_Eje_Vas_6);
var lyr_Eje_Vas_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Eje_Vas_6, 
                style: style_Eje_Vas_6,
                popuplayertitle: 'Eje_Vías',
                interactive: false,
    title: 'Eje_Vías<br />\
    <img src="styles/legend/Eje_Vas_6_0.png" /> Vía de Servicio<br />\
    <img src="styles/legend/Eje_Vas_6_1.png" /> Vía Principal<br />\
    <img src="styles/legend/Eje_Vas_6_2.png" /> Vía Secundaria<br />' });
var format_Cordn_de_Acera_7 = new ol.format.GeoJSON();
var features_Cordn_de_Acera_7 = format_Cordn_de_Acera_7.readFeatures(json_Cordn_de_Acera_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cordn_de_Acera_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cordn_de_Acera_7.addFeatures(features_Cordn_de_Acera_7);
var lyr_Cordn_de_Acera_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cordn_de_Acera_7, 
                style: style_Cordn_de_Acera_7,
                popuplayertitle: 'Cordón_de_Acera',
                interactive: false,
                title: '<img src="styles/legend/Cordn_de_Acera_7.png" /> Cordón_de_Acera'
            });
var format_LotesUrbAguarage_8 = new ol.format.GeoJSON();
var features_LotesUrbAguarage_8 = format_LotesUrbAguarage_8.readFeatures(json_LotesUrbAguarage_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LotesUrbAguarage_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LotesUrbAguarage_8.addFeatures(features_LotesUrbAguarage_8);
var lyr_LotesUrbAguarage_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LotesUrbAguarage_8,
maxResolution:0.42006699228392946,
 
                style: style_LotesUrbAguarage_8,
                popuplayertitle: 'Lotes Urb. Aguaragüe',
                interactive: true,
    title: 'Lotes Urb. Aguaragüe<br />\
    <img src="styles/legend/LotesUrbAguarage_8_0.png" /> Residencial<br />\
    <img src="styles/legend/LotesUrbAguarage_8_1.png" /> Ochave<br />' });
var format_reasPblicas_9 = new ol.format.GeoJSON();
var features_reasPblicas_9 = format_reasPblicas_9.readFeatures(json_reasPblicas_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reasPblicas_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reasPblicas_9.addFeatures(features_reasPblicas_9);
var lyr_reasPblicas_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reasPblicas_9, 
                style: style_reasPblicas_9,
                popuplayertitle: 'Áreas Públicas',
                interactive: false,
    title: 'Áreas Públicas<br />\
    <img src="styles/legend/reasPblicas_9_0.png" /> Cause de Quebrada<br />\
    <img src="styles/legend/reasPblicas_9_1.png" /> Servidumbre de Protección<br />\
    <img src="styles/legend/reasPblicas_9_2.png" /> Área Verde<br />' });
var format_vertices_10 = new ol.format.GeoJSON();
var features_vertices_10 = format_vertices_10.readFeatures(json_vertices_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vertices_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vertices_10.addFeatures(features_vertices_10);
var lyr_vertices_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vertices_10,
maxResolution:0.21003349614196473,
 
                style: style_vertices_10,
                popuplayertitle: 'vertices',
                interactive: false,
                title: '<img src="styles/legend/vertices_10.png" /> vertices'
            });

lyr_Satellite_0.setVisible(true);lyr_GoogleSatelliteHybrid_1.setVisible(true);lyr_manzanos_2.setVisible(true);lyr_reaUrbanaHomologada_3.setVisible(true);lyr_Poligonos_4.setVisible(true);lyr_predio_line_5.setVisible(true);lyr_Eje_Vas_6.setVisible(true);lyr_Cordn_de_Acera_7.setVisible(true);lyr_LotesUrbAguarage_8.setVisible(true);lyr_reasPblicas_9.setVisible(true);lyr_vertices_10.setVisible(true);
var layersList = [lyr_Satellite_0,lyr_GoogleSatelliteHybrid_1,lyr_manzanos_2,lyr_reaUrbanaHomologada_3,lyr_Poligonos_4,lyr_predio_line_5,lyr_Eje_Vas_6,lyr_Cordn_de_Acera_7,lyr_LotesUrbAguarage_8,lyr_reasPblicas_9,lyr_vertices_10];
lyr_manzanos_2.set('fieldAliases', {'qc_id': 'qc_id', 'objectid': 'objectid', 'manzano': 'manzano', 'shape_length': 'shape_length', 'shape_area': 'shape_area', });
lyr_reaUrbanaHomologada_3.set('fieldAliases', {'qc_id': 'qc_id', 'objectid_1': 'objectid_1', 'objectid': 'objectid', 'descripcion': 'descripcion', 'shape_length': 'shape_length', 'shape_area': 'shape_area', });
lyr_Poligonos_4.set('fieldAliases', {'qc_id': 'qc_id', 'objectid': 'objectid', 'poligono': 'poligono', 'shape_length': 'shape_length', 'shape_area': 'shape_area', });
lyr_predio_line_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Length': 'SHAPE_Length', 'Direction': 'Direction', 'Distance': 'Distance', 'Radius': 'Radius', 'ArcLength': 'Arc Length', 'Radius2': 'Radius2', 'longitud': 'longitud', });
lyr_Eje_Vas_6.set('fieldAliases', {'qc_id': 'qc_id', 'objectid': 'objectid', 'shape_length': 'shape_length', 'nominacion': 'nominacion', 'categoria': 'categoria', });
lyr_Cordn_de_Acera_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Length': 'SHAPE_Length', });
lyr_LotesUrbAguarage_8.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'descripcio': 'descripcio', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'manzano': 'manzano', 'lote': 'lote', 'superficie': 'superficie', 'estado': 'estado', 'codigo_catastral': 'codigo_catastral', 'este_x': 'este_x', 'norte_y': 'norte_y', 'hiperlink': 'hiperlink', });
lyr_reasPblicas_9.set('fieldAliases', {'qc_id': 'qc_id', 'objectid': 'objectid', 'descripcio': 'descripcio', 'shape_length': 'shape_length', 'shape_area': 'shape_area', 'manzano': 'manzano', 'lote': 'lote', 'superficie': 'superficie', 'estado': 'estado', });
lyr_vertices_10.set('fieldAliases', {'qc_id': 'qc_id', 'objectid': 'objectid', });
lyr_manzanos_2.set('fieldImages', {'qc_id': 'TextEdit', 'objectid': 'TextEdit', 'manzano': 'TextEdit', 'shape_length': 'TextEdit', 'shape_area': 'TextEdit', });
lyr_reaUrbanaHomologada_3.set('fieldImages', {'qc_id': '', 'objectid_1': '', 'objectid': '', 'descripcion': '', 'shape_length': '', 'shape_area': '', });
lyr_Poligonos_4.set('fieldImages', {'qc_id': '', 'objectid': '', 'poligono': 'TextEdit', 'shape_length': '', 'shape_area': '', });
lyr_predio_line_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'Direction': 'TextEdit', 'Distance': 'TextEdit', 'Radius': 'TextEdit', 'ArcLength': 'TextEdit', 'Radius2': 'TextEdit', 'longitud': 'TextEdit', });
lyr_Eje_Vas_6.set('fieldImages', {'qc_id': 'TextEdit', 'objectid': 'TextEdit', 'shape_length': 'TextEdit', 'nominacion': 'TextEdit', 'categoria': 'TextEdit', });
lyr_Cordn_de_Acera_7.set('fieldImages', {'OBJECTID': 'TextEdit', 'SHAPE_Length': 'TextEdit', });
lyr_LotesUrbAguarage_8.set('fieldImages', {'OBJECTID': 'TextEdit', 'descripcio': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', 'manzano': 'TextEdit', 'lote': 'TextEdit', 'superficie': 'TextEdit', 'estado': 'TextEdit', 'codigo_catastral': 'TextEdit', 'este_x': 'TextEdit', 'norte_y': 'TextEdit', 'hiperlink': 'TextEdit', });
lyr_reasPblicas_9.set('fieldImages', {'qc_id': 'TextEdit', 'objectid': 'TextEdit', 'descripcio': 'TextEdit', 'shape_length': 'TextEdit', 'shape_area': 'TextEdit', 'manzano': 'TextEdit', 'lote': 'TextEdit', 'superficie': 'TextEdit', 'estado': 'TextEdit', });
lyr_vertices_10.set('fieldImages', {'qc_id': 'TextEdit', 'objectid': 'TextEdit', });
lyr_manzanos_2.set('fieldLabels', {'qc_id': 'no label', 'objectid': 'no label', 'manzano': 'no label', 'shape_length': 'no label', 'shape_area': 'no label', });
lyr_reaUrbanaHomologada_3.set('fieldLabels', {'qc_id': 'no label', 'objectid_1': 'no label', 'objectid': 'no label', 'descripcion': 'no label', 'shape_length': 'no label', 'shape_area': 'no label', });
lyr_Poligonos_4.set('fieldLabels', {'qc_id': 'no label', 'objectid': 'no label', 'poligono': 'no label', 'shape_length': 'no label', 'shape_area': 'no label', });
lyr_predio_line_5.set('fieldLabels', {'OBJECTID': 'no label', 'SHAPE_Length': 'no label', 'Direction': 'no label', 'Distance': 'no label', 'Radius': 'no label', 'ArcLength': 'no label', 'Radius2': 'no label', 'longitud': 'no label', });
lyr_Eje_Vas_6.set('fieldLabels', {'qc_id': 'no label', 'objectid': 'no label', 'shape_length': 'no label', 'nominacion': 'no label', 'categoria': 'no label', });
lyr_Cordn_de_Acera_7.set('fieldLabels', {'OBJECTID': 'no label', 'SHAPE_Length': 'no label', });
lyr_LotesUrbAguarage_8.set('fieldLabels', {'OBJECTID': 'hidden field', 'descripcio': 'inline label - visible with data', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', 'manzano': 'inline label - visible with data', 'lote': 'inline label - visible with data', 'superficie': 'inline label - visible with data', 'estado': 'inline label - visible with data', 'codigo_catastral': 'hidden field', 'este_x': 'hidden field', 'norte_y': 'hidden field', 'hiperlink': 'inline label - visible with data', });
lyr_reasPblicas_9.set('fieldLabels', {'qc_id': 'hidden field', 'objectid': 'hidden field', 'descripcio': 'inline label - always visible', 'shape_length': 'hidden field', 'shape_area': 'hidden field', 'manzano': 'inline label - always visible', 'lote': 'inline label - always visible', 'superficie': 'inline label - always visible', 'estado': 'inline label - always visible', });
lyr_vertices_10.set('fieldLabels', {'qc_id': 'no label', 'objectid': 'no label', });
lyr_vertices_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});