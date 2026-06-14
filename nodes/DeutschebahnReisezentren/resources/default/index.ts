import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "GET Reisezentren",
					"value": "GET Reisezentren",
					"action": "Get all station infos",
					"description": "Get all station infos",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/reisezentren"
						}
					}
				},
				{
					"name": "GET Reisezentren Loc",
					"value": "GET Reisezentren Loc",
					"action": "Get information about a station near a location",
					"description": "Get information about a station near a location",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/reisezentren/loc/{{$parameter[\"lat\"]}}/{{$parameter[\"lon\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /reisezentren",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reisezentren"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "A station name or part of it",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reisezentren"
					]
				}
			}
		},
		{
			"displayName": "GET /reisezentren/loc/{lat}/{lon}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reisezentren Loc"
					]
				}
			}
		},
		{
			"displayName": "Lat",
			"name": "lat",
			"required": true,
			"description": "Latitude",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reisezentren Loc"
					]
				}
			}
		},
		{
			"displayName": "Lon",
			"name": "lon",
			"required": true,
			"description": "Longitude",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reisezentren Loc"
					]
				}
			}
		},
];
