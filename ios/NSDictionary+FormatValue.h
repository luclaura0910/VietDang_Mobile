#import <Foundation/Foundation.h>

#define kUnknownValue 0

@interface NSDictionary (FormatValue)

- (NSInteger)integerValueForKey:(NSString*)key;
- (int)intValueForKey:(NSString*)key;
- (float)floatValueForKey:(NSString*)key;
- (long)longValueForKey:(NSString*)key;
- (double)doubleValueForKey:(NSString*)key;
- (NSString*)stringValueForKey:(NSString*)key;
- (NSDate*)dateFromTimeStampForKey:(NSString*)key;
- (BOOL)boolValueForKey:(NSString*)key;
- (NSArray*)arrayFromKey:(NSString*)key;
- (NSDictionary*)dictionaryForKey:(NSString*)key;
@end
