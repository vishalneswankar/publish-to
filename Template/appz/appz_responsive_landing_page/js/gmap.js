window.onload = function () {
        var styles = [
        {
          featureType: 'water', // set the water color
          elementType: 'geometry.fill', // apply the color only to the fill
          stylers: [
            { color: '#8fc3e6' }
          ]
        },{
          featureType: 'landscape.natural', // set the natural landscape
          elementType: 'all',
          stylers: [
            { hue: '#399fe5' },
            { lightness: -35 }
          ]
        }
        ,{
          featureType: 'poi', // set the point of interest
          elementType: 'geometry',
          stylers: [
            { hue: '#f9e0b7' },
            { lightness: 30 }
          ]
        },{
          featureType: 'road', // set the road
          elementType: 'geometry',
          stylers: [
            { hue: '#6aabd8' },
            { lightness: 14 }
          ]
        },{
          featureType: 'road.local', // set the local road
          elementType: 'all',
          stylers: [
            { hue: '#6aabd8' },
            { saturation: 100 },
            { lightness: -12 }
          ]
        }
      ];

      var options = {
        mapTypeControlOptions: {
          mapTypeIds: ['Styled']
        },
        center: new google.maps.LatLng(38.897893, -77.036487), // For Set your location check Documentation File
        zoom: 16,
        disableDefaultUI: true, 
        mapTypeId: 'Styled'
      };
      var div = document.getElementById('g_map');
      var map = new google.maps.Map(div, options);
      var styledMapType = new google.maps.StyledMapType(styles, { name: 'Styled' });
      map.mapTypes.set('Styled', styledMapType);
      }