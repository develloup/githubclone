package logging

import (
	"log"
	"reflect"
	"unsafe"
)

// func LogStructFieldsAndValues(s interface{}) {
// 	val := reflect.ValueOf(s)
// 	typ := reflect.TypeOf(s)

// 	// If it's a pointer dereference it
// 	if val.Kind() == reflect.Ptr {
// 		val = val.Elem()
// 		typ = typ.Elem()
// 	}

// 	if val.Kind() != reflect.Struct {
// 		log.Println("The type is not a struct")
// 		return
// 	}

// 	for i := 0; i < val.NumField(); i++ {
// 		field := typ.Field(i)
// 		value := val.Field(i)

// 		if field.PkgPath == "" {
// 			log.Printf("%s: %v", field.Name, value.Interface())
// 		}
// 	}
// }

func LogStructFieldsAndValues(s interface{}) {
	val := reflect.ValueOf(s)
	typ := reflect.TypeOf(s)

	if val.Kind() == reflect.Ptr {
		val = val.Elem()
		typ = typ.Elem()
	}

	if val.Kind() == reflect.Slice || val.Kind() == reflect.Array {
		for i := 0; i < val.Len(); i++ {
			log.Printf("Element #%d:", i)
			LogStructFieldsAndValues(val.Index(i).Interface())
		}
		return
	}

	if val.Kind() != reflect.Struct {
		log.Printf("The type is not a struct: %s", val.Kind())
		return
	}

	for i := 0; i < val.NumField(); i++ {
		field := typ.Field(i)
		value := val.Field(i)

		// Zugriff auf nicht-exportierte Felder
		var v interface{}
		if value.CanInterface() {
			v = value.Interface()
		} else {
			v = reflect.NewAt(value.Type(), unsafe.Pointer(value.UnsafeAddr())).Elem().Interface()
		}

		// Rekursiv für eingebettete Structs
		if field.Anonymous && value.Kind() == reflect.Struct {
			log.Printf("Embedded %s:", field.Type.Name())
			LogStructFieldsAndValues(v)
		} else {
			log.Printf("%s: %v", field.Name, v)
		}
	}
}
