var APP_DATA = {
  "scenes": [
    {
      "id": "0-frente",
      "name": "FRENTE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 0.4014368683716967,
        "pitch": -0.10464711186301301,
        "fov": 1.2752188746020257
      },
      "linkHotspots": [
        {
          "yaw": -0.014443058640825512,
          "pitch": 0.014218346577706598,
          "rotation": 0,
          "target": "1-ingreso"
        },
        {
          "yaw": 0.6511890317056093,
          "pitch": -0.0075044248724669416,
          "rotation": 0,
          "target": "3-ingreso-veicular-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-ingreso",
      "name": "INGRESO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 0.30400546641986104,
        "pitch": -0.3956538387740487,
        "fov": 1.2752188746020257
      },
      "linkHotspots": [
        {
          "yaw": -3.007836805942045,
          "pitch": 0.09929869492244592,
          "rotation": 0,
          "target": "0-frente"
        },
        {
          "yaw": -0.09556375401308159,
          "pitch": -0.08413894438137604,
          "rotation": 0,
          "target": "2-acceso"
        },
        {
          "yaw": 1.056433766456971,
          "pitch": 0.0692393325645888,
          "rotation": 0,
          "target": "3-ingreso-veicular-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-acceso",
      "name": "ACCESO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -0.08423388906653173,
        "pitch": 0.004259191071810164,
        "fov": 1.2752188746020257
      },
      "linkHotspots": [
        {
          "yaw": -2.9609636685224743,
          "pitch": 0.06966570810583406,
          "rotation": 0,
          "target": "1-ingreso"
        },
        {
          "yaw": -0.021786338583829945,
          "pitch": -0.08812232570314826,
          "rotation": 0,
          "target": "4-living-i"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-ingreso-veicular-",
      "name": "INGRESO VEICULAR ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 2.331166174460514,
        "pitch": -0.16021761916109867,
        "fov": 1.2752188746020257
      },
      "linkHotspots": [
        {
          "yaw": 1.7479010047815144,
          "pitch": 0.15284204371686805,
          "rotation": 0,
          "target": "1-ingreso"
        },
        {
          "yaw": 0.4028844145049355,
          "pitch": 0.036012388362753,
          "rotation": 0,
          "target": "0-frente"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-living-i",
      "name": "LIVING I",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.0139167857893998,
          "pitch": 0.09041203834141953,
          "rotation": 0,
          "target": "5-toilet"
        },
        {
          "yaw": 3.014574140920944,
          "pitch": -0.03284208176145853,
          "rotation": 0,
          "target": "2-acceso"
        },
        {
          "yaw": -0.23048654134307256,
          "pitch": 0.19390025017042234,
          "rotation": 0,
          "target": "6-living-ii"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-toilet",
      "name": "TOILET",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.683519025134509,
          "pitch": 0.0827329925317386,
          "rotation": 0,
          "target": "4-living-i"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-living-ii",
      "name": "LIVING II",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.1282571183743837,
          "pitch": 0.145121939472018,
          "rotation": 0,
          "target": "4-living-i"
        },
        {
          "yaw": 1.5612694108243934,
          "pitch": 0.20718021385089358,
          "rotation": 0,
          "target": "7-living-iii"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-living-iii",
      "name": "LIVING III",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.705634571080516,
          "pitch": 0.19084112635047568,
          "rotation": 0,
          "target": "6-living-ii"
        },
        {
          "yaw": 2.9801938011694418,
          "pitch": 0.028847420075166497,
          "rotation": 0,
          "target": "11-escaleras"
        },
        {
          "yaw": -0.5523550762559033,
          "pitch": 0.10398787971513812,
          "rotation": 0,
          "target": "20-piscina"
        },
        {
          "yaw": 0.4753224603678774,
          "pitch": 0.1387198146986428,
          "rotation": 0,
          "target": "10-playroom"
        },
        {
          "yaw": -2.7072858001496947,
          "pitch": 0.1263222696591626,
          "rotation": 0,
          "target": "4-living-i"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-parque",
      "name": "PARQUE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -0.0730598316868516,
        "pitch": -0.023266700626146886,
        "fov": 1.2752188746020257
      },
      "linkHotspots": [
        {
          "yaw": 2.721187834845038,
          "pitch": 0.14840846387666318,
          "rotation": 0,
          "target": "20-piscina"
        },
        {
          "yaw": 2.0161013063266715,
          "pitch": 0.12794618536141122,
          "rotation": 0,
          "target": "9-solarium"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-solarium",
      "name": "SOLARIUM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -0.9046276248815985,
        "pitch": 0.5603189858260613,
        "fov": 1.2752188746020257
      },
      "linkHotspots": [
        {
          "yaw": -2.667065800976724,
          "pitch": 0.12707029491763322,
          "rotation": 12.566370614359176,
          "target": "20-piscina"
        },
        {
          "yaw": -1.4426291972152026,
          "pitch": 0.06920994121222002,
          "rotation": 0,
          "target": "8-parque"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-playroom",
      "name": "PLAYROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.49717500617429167,
          "pitch": 0.14931358665412375,
          "rotation": 0,
          "target": "20-piscina"
        },
        {
          "yaw": 3.044513411206248,
          "pitch": 0.15135089451326422,
          "rotation": 0,
          "target": "7-living-iii"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-escaleras",
      "name": "ESCALERAS",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 1.2889107907381039,
        "pitch": 0.2793372806513652,
        "fov": 1.2752188746020257
      },
      "linkHotspots": [
        {
          "yaw": 2.2432512225295307,
          "pitch": 0.4002839190229963,
          "rotation": 3.141592653589793,
          "target": "7-living-iii"
        },
        {
          "yaw": 1.6975267406221084,
          "pitch": -0.08983609163736261,
          "rotation": 0,
          "target": "12-accesos-pa"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-accesos-pa",
      "name": "ACCESOS PA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.8490144943950604,
          "pitch": 0.1696042262079196,
          "rotation": 3.141592653589793,
          "target": "11-escaleras"
        },
        {
          "yaw": 1.5020634838094615,
          "pitch": 0.11779941444307696,
          "rotation": 0,
          "target": "13-habitacion-principal-i"
        },
        {
          "yaw": -2.7739759994768036,
          "pitch": 0.10375935495013522,
          "rotation": 0,
          "target": "19-bao-pa"
        },
        {
          "yaw": -2.1115182183048784,
          "pitch": 0.08080491705685233,
          "rotation": 0,
          "target": "17-cuarto-ii"
        },
        {
          "yaw": -1.4672042542720263,
          "pitch": 0.08195290919569231,
          "rotation": 0,
          "target": "16-cuarto-i"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-habitacion-principal-i",
      "name": "HABITACION PRINCIPAL I",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -2.3259360657699872,
        "pitch": 0.3425050530701377,
        "fov": 1.2752188746020257
      },
      "linkHotspots": [
        {
          "yaw": 1.354242959456018,
          "pitch": 0.13203552122453033,
          "rotation": 0,
          "target": "14-vestidor-"
        },
        {
          "yaw": 0.1499284926015072,
          "pitch": 0.09207753499437032,
          "rotation": 0,
          "target": "12-accesos-pa"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-vestidor-",
      "name": "VESTIDOR ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 2.3280935116609855,
        "pitch": 0.2469781187022697,
        "fov": 1.2752188746020257
      },
      "linkHotspots": [
        {
          "yaw": 2.946877474292176,
          "pitch": 0.14962614189034795,
          "rotation": 0,
          "target": "15-bao-habitacion-principal"
        },
        {
          "yaw": -0.09316922638735292,
          "pitch": 0.19065202625313304,
          "rotation": 0,
          "target": "13-habitacion-principal-i"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-bao-habitacion-principal",
      "name": "BAÑO HABITACION PRINCIPAL",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -0.45842403369772633,
        "pitch": 0.5932191143422578,
        "fov": 1.2752188746020257
      },
      "linkHotspots": [
        {
          "yaw": 3.1296396837964036,
          "pitch": 0.20718168230559542,
          "rotation": 0,
          "target": "14-vestidor-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-cuarto-i",
      "name": "CUARTO I",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.8618184558560245,
          "pitch": 0.11167584100837757,
          "rotation": 5.497787143782138,
          "target": "12-accesos-pa"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-cuarto-ii",
      "name": "CUARTO II",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.2579235953210848,
          "pitch": 0.11157307429189167,
          "rotation": 0,
          "target": "18-balcon-"
        },
        {
          "yaw": -3.080418073746774,
          "pitch": 0.13899703525156148,
          "rotation": 0,
          "target": "12-accesos-pa"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-balcon-",
      "name": "BALCON ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 0.10151404833028543,
        "pitch": 0.12671093438660108,
        "fov": 1.2752188746020257
      },
      "linkHotspots": [
        {
          "yaw": -3.036340425431284,
          "pitch": 0.15527980653146756,
          "rotation": 0,
          "target": "17-cuarto-ii"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-bao-pa",
      "name": "BAÑO PA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.8090250402497823,
          "pitch": -0.13820882471784657,
          "rotation": 0,
          "target": "12-accesos-pa"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "20-piscina",
      "name": "PISCINA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.509169683739696,
          "pitch": 0.20030823385165242,
          "rotation": 0,
          "target": "9-solarium"
        },
        {
          "yaw": -1.0128351320130502,
          "pitch": 0.060093215532145194,
          "rotation": 0,
          "target": "8-parque"
        },
        {
          "yaw": 3.0500113966664735,
          "pitch": 0.1266914650612918,
          "rotation": 0,
          "target": "10-playroom"
        },
        {
          "yaw": -2.793545285723054,
          "pitch": 0.07062922363980384,
          "rotation": 0,
          "target": "7-living-iii"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Tour virtual - puertos ",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
