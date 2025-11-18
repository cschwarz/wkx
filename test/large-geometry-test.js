var assert = require('assert');
var wkx = require('../lib/wkx');

describe('Large Geometry Tests', function () {
    this.timeout(60000); // Set longer timeout for large data tests

    describe('Large MultiPolygon', function () {
        it('should parse a MultiPolygon with many coordinates without stack overflow', function () {
            // Generate a large polygon with many coordinates
            // 100000+ coordinates will trigger stack overflow with push.apply
            var numCoordinates = 150000;
            var coordinates = [];
            
            for (var i = 0; i < numCoordinates; i++) {
                var angle = (i / numCoordinates) * 2 * Math.PI;
                var x = -159.69 + Math.cos(angle) * 0.01;
                var y = 68.27 + Math.sin(angle) * 0.01;
                coordinates.push(x + ' ' + y);
            }
            
            // Close the ring by adding the first coordinate at the end
            var angle0 = 0;
            var x0 = -159.69 + Math.cos(angle0) * 0.01;
            var y0 = 68.27 + Math.sin(angle0) * 0.01;
            coordinates.push(x0 + ' ' + y0);
            
            var wkt = 'MULTIPOLYGON (((' + coordinates.join(', ') + ')))';
            
            // This should not throw "Maximum call stack size exceeded"
            var geometry = wkx.Geometry.parse(wkt);
            
            assert(geometry instanceof wkx.MultiPolygon);
            assert.strictEqual(geometry.polygons.length, 1);
            assert.strictEqual(geometry.polygons[0].exteriorRing.length, numCoordinates + 1);
        });

        it('should parse a MultiPolygon with multiple polygons with many coordinates', function () {
            var numPolygons = 3;
            var numCoordinatesPerPolygon = 50000;
            var polygonWkts = [];
            
            for (var p = 0; p < numPolygons; p++) {
                var coordinates = [];
                var baseX = -159.69 + (p * 0.1);
                var baseY = 68.27 + (p * 0.1);
                
                for (var i = 0; i < numCoordinatesPerPolygon; i++) {
                    var angle = (i / numCoordinatesPerPolygon) * 2 * Math.PI;
                    var x = baseX + Math.cos(angle) * 0.01;
                    var y = baseY + Math.sin(angle) * 0.01;
                    coordinates.push(x + ' ' + y);
                }
                
                // Close the ring
                var angle0 = 0;
                var x0 = baseX + Math.cos(angle0) * 0.01;
                var y0 = baseY + Math.sin(angle0) * 0.01;
                coordinates.push(x0 + ' ' + y0);
                
                polygonWkts.push('((' + coordinates.join(', ') + '))');
            }
            
            var wkt = 'MULTIPOLYGON (' + polygonWkts.join(', ') + ')';
            
            var geometry = wkx.Geometry.parse(wkt);
            
            assert(geometry instanceof wkx.MultiPolygon);
            assert.strictEqual(geometry.polygons.length, numPolygons);
            
            for (var j = 0; j < numPolygons; j++) {
                assert.strictEqual(geometry.polygons[j].exteriorRing.length, numCoordinatesPerPolygon + 1);
            }
        });
    });

    describe('Large LineString', function () {
        it('should parse a LineString with many coordinates without stack overflow', function () {
            var numCoordinates = 150000;
            var coordinates = [];
            
            for (var i = 0; i < numCoordinates; i++) {
                var x = -180 + (i / numCoordinates) * 360;
                var y = -90 + Math.sin((i / numCoordinates) * 4 * Math.PI) * 90;
                coordinates.push(x + ' ' + y);
            }
            
            var wkt = 'LINESTRING (' + coordinates.join(', ') + ')';
            
            var geometry = wkx.Geometry.parse(wkt);
            
            assert(geometry instanceof wkx.LineString);
            assert.strictEqual(geometry.points.length, numCoordinates);
        });
    });

    describe('Large Polygon', function () {
        it('should parse a Polygon with many coordinates without stack overflow', function () {
            var numCoordinates = 150000;
            var coordinates = [];
            
            for (var i = 0; i < numCoordinates; i++) {
                var angle = (i / numCoordinates) * 2 * Math.PI;
                var x = 10 + Math.cos(angle) * 5;
                var y = 10 + Math.sin(angle) * 5;
                coordinates.push(x + ' ' + y);
            }
            
            // Close the ring
            var angle0 = 0;
            var x0 = 10 + Math.cos(angle0) * 5;
            var y0 = 10 + Math.sin(angle0) * 5;
            coordinates.push(x0 + ' ' + y0);
            
            var wkt = 'POLYGON ((' + coordinates.join(', ') + '))';
            
            var geometry = wkx.Geometry.parse(wkt);
            
            assert(geometry instanceof wkx.Polygon);
            assert.strictEqual(geometry.exteriorRing.length, numCoordinates + 1);
        });
    });

    describe('Large MultiPoint', function () {
        it('should parse a MultiPoint with many coordinates without stack overflow', function () {
            var numCoordinates = 150000;
            var coordinates = [];
            
            for (var i = 0; i < numCoordinates; i++) {
                var x = -180 + (i / numCoordinates) * 360;
                var y = -90 + (i / numCoordinates) * 180;
                coordinates.push(x + ' ' + y);
            }
            
            var wkt = 'MULTIPOINT (' + coordinates.join(', ') + ')';
            
            var geometry = wkx.Geometry.parse(wkt);
            
            assert(geometry instanceof wkx.MultiPoint);
            assert.strictEqual(geometry.points.length, numCoordinates);
        });
    });
});
